// validate.js — Kubernetes Deployment validation tests
const fs = require('fs');
const path = require('path');

let passed = 0, failed = 0, total = 0;

function test(desc, fn) {
  total++;
  try { fn(); passed++; console.log(`  ✓ ${desc}`); }
  catch (e) { failed++; console.error(`  ✗ ${desc}\n    Error: ${e.message}`); }
}

function assert(c, m) { if (!c) throw new Error(m || 'Assertion failed'); }

console.log('\n🧪 Running Kubernetes Deployment validation tests...\n');

// Structure tests
test('index.html exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'index.html')), 'index.html not found');
});
test('package.json exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'package.json')), 'package.json not found');
});
test('Dockerfile exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'Dockerfile')), 'Dockerfile not found');
});
test('k8s/deployment.yaml exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'k8s', 'deployment.yaml')), 'deployment.yaml not found');
});
test('k8s/service.yaml exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'k8s', 'service.yaml')), 'service.yaml not found');
});
test('k8s/ingress.yaml exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'k8s', 'ingress.yaml')), 'ingress.yaml not found');
});
test('k8s/namespace.yaml exists', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'k8s', 'namespace.yaml')), 'namespace.yaml not found');
});
test('.github/workflows directory exists', () => {
  const p = path.join(__dirname, '..', '.github', 'workflows');
  assert(fs.existsSync(p), 'Workflow directory not found');
});

// HTML tests
test('HTML5 doctype present', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(h.includes('<!DOCTYPE html>'), 'Missing doctype');
});
test('viewport meta tag present', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(h.includes('viewport'), 'Missing viewport');
});
test('Name "Udit Prasad" present', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(h.includes('Udit Prasad'), 'Name not found');
});
test('Email link present', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(h.includes('uditprasad32@gmail.com'), 'Email not found');
});
test('LinkedIn link present', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(h.includes('linkedin.com/in/uditprasad32'), 'LinkedIn not found');
});
test('GitHub link present', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(h.includes('github.com/uditprasad2903'), 'GitHub not found');
});

// Dockerfile tests
test('Dockerfile has FROM instruction', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'Dockerfile'), 'utf8');
  assert(d.includes('FROM'), 'Missing FROM instruction');
});
test('Dockerfile has EXPOSE instruction', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'Dockerfile'), 'utf8');
  assert(d.includes('EXPOSE'), 'Missing EXPOSE instruction');
});
test('Dockerfile has HEALTHCHECK', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'Dockerfile'), 'utf8');
  assert(d.includes('HEALTHCHECK'), 'Missing HEALTHCHECK');
});

// K8s manifest tests
test('deployment.yaml has replicas >= 2', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'deployment.yaml'), 'utf8');
  assert(d.includes('replicas:'), 'Missing replicas');
  const match = d.match(/replicas:\s*(\d+)/);
  assert(match && parseInt(match[1]) >= 2, 'Less than 2 replicas');
});
test('deployment.yaml has livenessProbe', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'deployment.yaml'), 'utf8');
  assert(d.includes('livenessProbe'), 'Missing livenessProbe');
});
test('deployment.yaml has readinessProbe', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'deployment.yaml'), 'utf8');
  assert(d.includes('readinessProbe'), 'Missing readinessProbe');
});
test('deployment.yaml has RollingUpdate strategy', () => {
  const d = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'deployment.yaml'), 'utf8');
  assert(d.includes('RollingUpdate'), 'Missing RollingUpdate strategy');
});
test('service.yaml has correct service type', () => {
  const s = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'service.yaml'), 'utf8');
  assert(s.includes('NodePort') || s.includes('LoadBalancer'), 'Missing service type');
});
test('ingress.yaml has path configuration', () => {
  const i = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'ingress.yaml'), 'utf8');
  assert(i.includes('path:') && i.includes('backend'), 'Missing ingress path config');
});
test('namespace.yaml defines namespace', () => {
  const n = fs.readFileSync(path.join(__dirname, '..', 'k8s', 'namespace.yaml'), 'utf8');
  assert(n.includes('Namespace') && n.includes('kind'), 'Missing namespace definition');
});

// Package.json tests
test('package.json has required scripts', () => {
  const p = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
  assert(p.scripts.test, 'Missing test');
  assert(p.scripts.build, 'Missing build');
  assert(p.scripts['k8s:deploy'], 'Missing k8s:deploy');
});
test('package.json has correct name', () => {
  const p = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
  assert(p.name === 'kubernetes-sample-app', 'Incorrect project name');
});

// CI/CD tests
test('Workflow has lint job', () => {
  const w = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(w.includes('lint:'), 'Missing lint');
});
test('Workflow has test job', () => {
  const w = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(w.includes('test:'), 'Missing test');
});
test('Workflow has build job', () => {
  const w = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(w.includes('build:'), 'Missing build');
});
test('Workflow has deploy job', () => {
  const w = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(w.includes('deploy:'), 'Missing deploy');
});
test('Workflow triggers on push', () => {
  const w = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(w.includes('push:') && w.includes('main'), 'Missing push trigger');
});
test('Workflow triggers on PR', () => {
  const w = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(w.includes('pull_request:'), 'Missing PR trigger');
});

console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed, ${total} total\n`);
if (failed > 0) process.exit(1);
console.log('✅ All tests passed! K8s project is ready for deployment.\n');
