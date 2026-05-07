import { writeFileSync } from 'fs';

export function readPackage(pkg, context) {
  if (pkg.name === '@pnpm11-demo/core') {
    pkg.dependencies = {
      ...pkg.dependencies,
      '@pnpm11-demo/utils': 'workspace:*'
    };
  }

  if (pkg.name === '@pnpm11-demo/utils') {
    pkg.exports = {
      '.': {
        import: './dist/index.js',
        types: './dist/index.d.ts'
      }
    };
  }

  return pkg;
}

export async function afterAllDependenciesResolved(ctx) {
  const deps = ctx.dependencies;
  const depNames = deps.map(d => d.alias).join(', ');
  console.log(`[pnpmfile.mjs] Resolved ${deps.length} dependencies: ${depNames || 'none'}`);

  const lockfilePath = './.pnpmfile-log.json';
  writeFileSync(lockfilePath, JSON.stringify({
    timestamp: new Date().toISOString(),
    dependencyCount: deps.length,
    hook: 'afterAllDependenciesResolved'
  }, null, 2));
}
