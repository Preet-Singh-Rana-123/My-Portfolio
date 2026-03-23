import { spawn } from 'node:child_process'

const api = spawn(process.execPath, ['server.mjs', '--api-only'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: process.env.API_PORT || '8787',
  },
})

const web = spawn('npm', ['run', 'dev:web'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
})

function shutdown(code = 0) {
  api.kill('SIGTERM')
  web.kill('SIGTERM')
  process.exit(code)
}

api.on('exit', (code) => {
  if (code !== 0) shutdown(code ?? 1)
})

web.on('exit', (code) => {
  shutdown(code ?? 0)
})

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))
