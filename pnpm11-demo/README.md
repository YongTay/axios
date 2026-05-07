# pnpm 11 新特性演示项目

本项目展示了 pnpm 11 的主要更新内容，帮助开发者快速了解版本变化。

## 项目结构

```
pnpm11-demo/
├── pnpm-workspace.yaml          # 工作区配置（新版核心）
├── package.json                 # 根包配置
├── packages/
│   ├── core/                    # 核心包示例
│   │   ├── package.json
│   │   └── src/index.ts
│   └── utils/                   # 工具包示例
│       ├── package.json
│       └── src/index.ts
├── .pnpmfile.mjs               # ESM 钩子文件（新增）
└── README.md
```

## 主要更新内容

### 1. 安全性默认配置强化

pnpm 11 默认启用供应链保护，减少恶意包攻击风险：

```yaml
# pnpm-workspace.yaml
# minimumReleaseAge: 1440 (默认1天) - 新发布的包需等待1天才能安装
# blockExoticSubdeps: true (默认) - 阻止非标准依赖
# strictDepBuilds: true (默认) - 严格依赖构建
# optimisticRepeatInstall: true (默认) - 乐观重复安装
# verifyDepsBeforeRun: install (默认) - 运行前验证
```

### 2. 构建配置简化

旧的多个构建相关设置统一为 `allowBuilds`：

```yaml
# v10 旧配置（已废弃）
onlyBuiltDependencies:
  - electron
onlyBuiltDependenciesFile: "allowed-builds.json"
neverBuiltDependencies:
  - core-js
ignoredBuiltDependencies:
  - esbuild

# v11 新配置
allowBuilds:
  electron: true    # 允许构建
  core-js: false    # 禁止构建
  esbuild: false    # 禁止构建
```

### 3. 配置文件分离

`.npmrc` 现在只包含认证和 registry 配置，其他设置移至 `pnpm-workspace.yaml`：

```yaml
# .npmrc（仅认证和 registry）
@my-org:registry=https://private.example.com/
//private.example.com/:_authToken=${MY_NPM_TOKEN}

# pnpm-workspace.yaml（其他所有配置）
publicHoistPattern:
  - "*types*"
  - "*eslint*"
savePrefix: "~"
resolutionMode: highest
```

### 4. 包级配置

通过 `packageConfigs` 为各子项目设置独立配置：

```yaml
packages:
  - "packages/core"
  - "packages/utils"
packageConfigs:
  "core":
    saveExact: true
    engine-strict: true
  "utils":
    savePrefix: "^"
    onlyBuiltDependencies:
      - native-binding
```

### 5. ESM pnpmfile 支持

新增 `.pnpmfile.mjs` 支持 ESM 语法的钩子文件：

```javascript
// .pnpmfile.mjs
import { writeFileSync } from 'fs';

export function readPackage(pkg, context) {
  // 可以使用 ESM 语法
  if (pkg.name === '@demo/internal') {
    pkg.dependencies['@babel/runtime'] = '^7.24.0';
  }
  return pkg;
}

export async function afterAllDependenciesResolved({ dependencies }) {
  // 支持异步操作
  console.log('Dependencies resolved:', dependencies.length);
}
```

### 6. 全局安装隔离

全局安装现在使用独立的虚拟存储，避免包之间冲突：

```bash
# v10
pnpm install -g typescript

# v11（仍然使用）
pnpm add -g typescript

# 每个全局包有独立目录：
# ~/.local/share/pnpm/global/<package-name>/
```

### 7. SQLite 存储索引

Store v11 使用 SQLite 数据库替代 JSON 文件，减少文件系统调用，提升安装速度。

### 8. 环境变量前缀变更

```bash
# v10
npm_config_registry=https://registry.npmmirror.com/

# v11
pnpm_config_registry=https://registry.npmmirror.com/
```

## 快速开始

### 安装 pnpm 11

```bash
npm install -g pnpm@11

# 或使用 corepack
corepack enable
corepack prepare pnpm@11 --activate
```

### 运行演示

```bash
# 安装依赖
pnpm install

# 查看配置
pnpm config list

# 构建所有包
pnpm -r build

# 审计依赖
pnpm audit
```

## 迁移指南

### 自动迁移

```bash
pnpx codemod run pnpm-v10-to-v11
```

### 手动迁移要点

1. 将 `package.json` 中的 `pnpm` 字段移至 `pnpm-workspace.yaml`
2. 将 `.npmrc` 中的非认证配置移至 `pnpm-workspace.yaml`
3. 将构建相关配置合并为 `allowBuilds`
4. 将 CVE ID 转换为 GHSA ID（用于 `auditConfig.ignoreGhsas`）
5. 将 `npm_config_*` 环境变量重命名为 `pnpm_config_*`

## 完整变更列表

| 变更项 | 旧版本 | 新版本 |
|--------|--------|--------|
| Node.js 要求 | v18+ | v22+ |
| `minimumReleaseAge` | 0 | 1440 |
| `blockExoticSubdeps` | false | true |
| `strictDepBuilds` | false | true |
| 默认 `package.json#type` | commonjs | module |
| `pnpm add -p` | --parseable | --save-prod |
| `pnpm add -d` | --loglevel=info | --save-dev |
| pnpmfile 扩展名 | .js | .mjs |

## 参考链接

- [pnpm 11 官方博客](https://pnpm.io/blog/releases/11.0)
- [迁移指南](https://pnpm.io/11.x/migration)
- [完整变更日志](https://github.com/pnpm/pnpm/blob/main/pnpm/CHANGELOG.md)
