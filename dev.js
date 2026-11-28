const { spawn } = require('child_process');
const path = require('path');

const services = [
  { name: 'backend', cwd: path.join(__dirname, 'backend') },
  { name: 'client', cwd: path.join(__dirname, 'client') },
];

const children = [];

function shutdown(signal) {
  for (const child of children) {
    if (!child.killed) {
      child.kill(signal);
    }
  }
  process.exit(0);
}

for (const svc of services) {
  const child = spawn('npm run dev', {
    cwd: svc.cwd,
    stdio: 'inherit',
    shell: true,
  });

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${svc.name}] exited with code ${code}`);
    }
  });

  children.push(child);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
