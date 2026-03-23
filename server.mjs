import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function loadDotEnv() {
  const envPath = path.join(__dirname, '.env')

  if (!existsSync(envPath)) return

  const content = readFileSync(envPath, 'utf8')

  for (const rawLine of content.split('\n')) {
    const line = rawLine.trim()

    if (!line || line.startsWith('#')) continue

    const separatorIndex = line.indexOf('=')
    if (separatorIndex === -1) continue

    const key = line.slice(0, separatorIndex).trim()
    const value = line.slice(separatorIndex + 1).trim()

    if (!key || process.env[key] !== undefined) continue

    process.env[key] = value.replace(/^['"]|['"]$/g, '')
  }
}

loadDotEnv()

const DIST_DIR = path.join(__dirname, 'dist')
const PORT = Number(process.env.PORT || 8787)
const HOST = process.env.HOST || '0.0.0.0'

const leetcodeQuery = `
  query userProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
        reputation
        starRating
        realName
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
    }
  }
`

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

function getCountByDifficulty(entries, difficulty) {
  return entries.find((entry) => entry.difficulty === difficulty)?.count ?? 0
}

function getMatch(text, pattern) {
  return text.match(pattern)?.[1] ?? null
}

function extractGfgUserData(normalizedHtml) {
  const marker = '"userData":{"message":"data retrieved successfully","data":{'
  const startIndex = normalizedHtml.indexOf(marker)

  if (startIndex === -1) return null

  const section = normalizedHtml.slice(startIndex, startIndex + 1600)

  return {
    name: getMatch(section, /"name":"([^"]+)"/),
    score: getMatch(section, /"score":(\d+)/),
    solved: getMatch(section, /"total_problems_solved":(\d+)/),
    instituteRank: getMatch(section, /"institute_rank":(\d+)/),
    createdDate: getMatch(section, /"created_date":"([^"]+)"/),
  }
}

function extractGfgBreakdown(normalizedHtml) {
  const school = getMatch(normalizedHtml, /SCHOOL\s*\((\d+)\)/i)
  const basic = getMatch(normalizedHtml, /BASIC\s*\((\d+)\)/i)
  const easy = getMatch(normalizedHtml, /EASY\s*\((\d+)\)/i)
  const medium = getMatch(normalizedHtml, /MEDIUM\s*\((\d+)\)/i)
  const hard = getMatch(normalizedHtml, /HARD\s*\((\d+)\)/i)

  if (!school && !basic && !easy && !medium && !hard) {
    return null
  }

  return {
    school: Number(school || 0),
    basic: Number(basic || 0),
    easy: Number(easy || 0),
    medium: Number(medium || 0),
    hard: Number(hard || 0),
  }
}

function countEntries(group) {
  if (!group || typeof group !== 'object') return 0
  return Object.keys(group).length
}

async function fetchGeeksforGeeksBreakdown(username) {
  const response = await fetch(
    'https://practiceapi.geeksforgeeks.org/api/v1/user/problems/submissions/',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({ handle: username }),
    },
  )

  if (!response.ok) {
    throw new Error(`GeeksforGeeks submissions request failed with ${response.status}.`)
  }

  const payload = await response.json()
  const result = payload?.result

  if (payload?.status !== 'success' || !result || typeof result !== 'object') {
    return null
  }

  return {
    school: countEntries(result.School),
    basic: countEntries(result.Basic),
    easy: countEntries(result.Easy),
    medium: countEntries(result.Medium),
    hard: countEntries(result.Hard),
  }
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end(JSON.stringify(payload))
}

async function fetchLeetCode(username) {
  const response = await fetch('https://leetcode.com/graphql/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: leetcodeQuery,
      variables: { username },
    }),
  })

  if (!response.ok) {
    throw new Error(`LeetCode request failed with ${response.status}.`)
  }

  const payload = await response.json()
  const user = payload?.data?.matchedUser

  if (!user) {
    throw new Error('LeetCode profile data was not found.')
  }

  const stats = user.submitStatsGlobal.acSubmissionNum

  return {
    title: user.profile.realName || user.username,
    solved: getCountByDifficulty(stats, 'All'),
    easy: getCountByDifficulty(stats, 'Easy'),
    medium: getCountByDifficulty(stats, 'Medium'),
    hard: getCountByDifficulty(stats, 'Hard'),
    ranking: user.profile.ranking,
    reputation: user.profile.reputation,
    starRating: user.profile.starRating,
  }
}

async function fetchGeeksforGeeks(username) {
  const response = await fetch(
    `https://www.geeksforgeeks.org/profile/${username}?tab=activity`,
  )

  if (!response.ok) {
    throw new Error(`GeeksforGeeks request failed with ${response.status}.`)
  }

  const html = await response.text()
  const normalized = html.replace(/\\"/g, '"')
  const parsed = extractGfgUserData(normalized)
  let breakdown = null

  try {
    breakdown = await fetchGeeksforGeeksBreakdown(username)
  } catch {
    breakdown = extractGfgBreakdown(normalized)
  }

  const name = parsed?.name
  const score = parsed?.score
  const solved = parsed?.solved
  const instituteRank = parsed?.instituteRank
  const createdDate = parsed?.createdDate

  if (!solved) {
    throw new Error('GeeksforGeeks solved count could not be parsed.')
  }

  return {
    title: name || username,
    score: Number(score || 0),
    solved: Number(solved),
    instituteRank: Number(instituteRank || 0),
    createdDate,
    breakdown,
  }
}

async function handleCodingProfiles(requestUrl, response) {
  const leetcode = requestUrl.searchParams.get('leetcode')
  const geeksforgeeks = requestUrl.searchParams.get('geeksforgeeks')

  if (!leetcode || !geeksforgeeks) {
    sendJson(response, 400, {
      error: 'Both leetcode and geeksforgeeks usernames are required.',
    })
    return
  }

  const [leetcodeResult, gfgResult] = await Promise.allSettled([
    fetchLeetCode(leetcode),
    fetchGeeksforGeeks(geeksforgeeks),
  ])

  sendJson(response, 200, {
    leetcode:
      leetcodeResult.status === 'fulfilled'
        ? { status: 'ready', data: leetcodeResult.value, error: null }
        : { status: 'error', data: null, error: leetcodeResult.reason.message },
    geeksforgeeks:
      gfgResult.status === 'fulfilled'
        ? { status: 'ready', data: gfgResult.value, error: null }
        : { status: 'error', data: null, error: gfgResult.reason.message },
    syncedAt: new Date().toISOString(),
  })
}

async function serveStatic(requestPath, response) {
  const safePath = requestPath === '/' ? '/index.html' : requestPath
  const filePath = path.join(DIST_DIR, safePath)

  try {
    const content = await readFile(filePath)
    const ext = path.extname(filePath)
    response.writeHead(200, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
    })
    response.end(content)
  } catch {
    try {
      const fallback = await readFile(path.join(DIST_DIR, 'index.html'))
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      response.end(fallback)
    } catch {
      sendJson(response, 500, {
        error: 'Static assets are unavailable. Run npm run build first.',
      })
    }
  }
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url || '/', `http://${request.headers.host}`)

  if (requestUrl.pathname === '/api/coding-profiles') {
    try {
      await handleCodingProfiles(requestUrl, response)
    } catch (error) {
      sendJson(response, 500, {
        error: error instanceof Error ? error.message : 'Unexpected server error.',
      })
    }
    return
  }

  if (process.argv.includes('--api-only')) {
    sendJson(response, 404, { error: 'Not found.' })
    return
  }

  await serveStatic(requestUrl.pathname, response)
})

server.listen(PORT, HOST, () => {
  const mode = process.argv.includes('--api-only') ? 'API' : 'app'
  console.log(`Portfolio ${mode} server listening on http://${HOST}:${PORT}`)
})
