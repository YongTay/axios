# pnpm 11 Demo - ESM pnpmfile 示例

本项目使用 `.pnpmfile.mjs` 展示 pnpm 11 对 ESM 钩子文件的支持。

## pnpmfile 作用

pnpmfile 是一个钩子系统，允许你在安装过程中修改包的元数据。

### 支持的钩子

1. `readPackage(pkg, context)` - 读取包配置时调用
2. `afterAllResolved(manifests)` - 所有依赖解析完成后调用
3. `afterAllDependenciesResolved(ctx)` - 所有依赖的依赖解析完成后调用
4. `preResolution(manifest, target)` - 依赖解析前调用
5. `writePeerDependency(peer, context)` - 写入对等依赖时调用

### ESM 支持

pnpm 11 新增 `.pnpmfile.mjs` 支持，你可以：

- 使用 `import/export` 语法
- 使用顶层 `await`
- 使用 ES2022+ 语法

```javascript
// .pnpmfile.mjs - ESM 语法
import { writeFileSync } from 'fs';

export function readPackage(pkg, context) {
  if (pkg.name === '@my-org/special') {
    pkg.scripts = pkg.scripts || {};
    pkg.scripts.prepare = 'pnpm build';
  }
  return pkg;
}

export async function afterAllDependenciesResolved(ctx) {
  console.log('Dependencies resolved:', ctx.dependencies.length);
}
```

### 优先级

当 `.pnpmfile.mjs` 和 `.pnpmfile.cjs` 同时存在时，`.pnpmfile.mjs` 优先。

### 注意事项

- 钩子函数必须是 `async` 才能使用 `await`
- 建议将所有文件操作放在钩子中，避免直接修改 `node_modules`
- 在 monorepo 中，根目录的 pnpmfile 会自动应用于所有子包
