# 许可证模块主体页面迁移设计

## 背景

当前项目已经完成整体路由化与页面拆分，`/app/license` 仍然使用占位页承接许可证管理模块。用户另外提供了一个独立的 Demo 文件 `H材料智能化综合管理系统 Demo (含许可证AI审查).tsx`，其中已经实现了许可证管理相关的主体业务页面，但该 Demo 同时包含旧式布局和本地状态路由。

本次工作只迁移许可证管理相关的主体页面内容，不回退当前项目已经完成的整体架构改造。

## 范围

本次迁移包含：

- 将 Demo 中的 `LicenseManagement` 迁移为当前项目的真实列表页
- 将 Demo 中的 `LicenseDetail` 迁移为当前项目的真实详情审查页
- 为详情页新增真实路由 `/app/license/detail`
- 将许可证模块所需的 mock 数据补入当前项目数据文件
- 调整许可证相关跳转路径，使列表页与详情页形成完整路由流转

本次迁移不包含：

- 不迁移 Demo 里的 `AppLayout`
- 不迁移 Demo 里的 `currentPath` 和本地导航逻辑
- 不覆盖当前项目的 `Sidebar`、`Header`、`AppLayout`
- 不迁移 Demo 中其他模块页面
- 不做许可证模块的进一步组件细拆

## 方案选择

已确认采用 `方案 A`：

- 新增独立页面 `LicenseManagement`
- 新增独立页面 `LicenseDetail`
- 在现有 `routes.tsx` 中挂接真实路由
- 使用当前项目已有的布局与导航体系

不采用将列表页和详情页重新塞回单文件局部状态切换的方案，以避免重新引入伪路由结构。

## 目标结构

本次变更后涉及的核心文件如下：

```text
src/
├── data/
│   └── mock.ts
├── pages/
│   ├── Dashboard.tsx
│   ├── LicenseManagement.tsx
│   └── LicenseDetail.tsx
└── router/
    └── routes.tsx
```

说明：

- `LicenseManagement.tsx` 负责许可证列表、筛选栏和操作入口
- `LicenseDetail.tsx` 负责审查详情、材料目录、文档阅览区和 AI 审查助手
- `mock.ts` 负责补充许可证列表数据
- `Dashboard.tsx` 只做必要的跳转兼容调整
- `routes.tsx` 负责将占位页切换为真实页面

## 路由设计

本次许可证模块的目标路由如下：

```text
/app/license -> 许可证管理列表页
/app/license/detail -> 许可证审查详情页
```

路由行为要求：

- 点击左侧“许可证管理”进入 `/app/license`
- 在许可证列表中点击“办理审查”或“查看详情”，跳转到 `/app/license/detail`
- 在详情页点击返回按钮，回到 `/app/license`
- 其他现有路由保持不变

## 页面迁移设计

### LicenseManagement

来源：

- Demo 文件中的 `LicenseManagement`

迁移方式：

- 去掉 `navigate` props，改为在当前项目中使用 `useNavigate`
- 保留原有页面布局、筛选栏、搜索框、表格字段和按钮文案
- 保留原有视觉风格，尽量不改 UI 结构

数据来源：

- `MOCK_LICENSE_LIST`

交互要求：

- 列表按钮点击后跳转到 `/app/license/detail`

### LicenseDetail

来源：

- Demo 文件中的 `LicenseDetail`

迁移方式：

- 去掉 `navigate` props，改为使用 `useNavigate`
- 保留 `activeDoc` 本地状态
- 保留三栏式审查工作区布局
- 保留文档目录树、模拟文档阅览区、AI 审查意见区域和底部人工意见输入框

交互要求：

- 返回按钮跳回 `/app/license`
- 文档目录点击可以切换当前高亮文档

## 数据设计

需要在 `src/data/mock.ts` 中新增许可证数据：

- `MOCK_LICENSE_LIST`

字段沿用 Demo：

- `id`
- `company`
- `type`
- `material`
- `date`
- `status`
- `aiPreCheck`
- `aiRisk`

兼容调整：

- 当前 `MOCK_TODO_LIST` 第一项暂时仍可保留跳到 `/app/license`
- 若需要让工作台待办直接进入许可证详情页，可在实现阶段决定是否将该条路径改为 `/app/license/detail`
- 默认策略是最小改动，待办保留进入列表页，详情页从列表操作进入

## 与现有架构的衔接

### Dashboard

保留当前页面结构不变，仅确保许可证相关跳转路径不会失效。

### routes.tsx

当前 `/app/license` 使用 `PlaceholderPage`，迁移后需要：

- 用 `LicenseManagement` 替换 `/app/license`
- 新增 `/app/license/detail`

### Sidebar

无需改动。菜单仍只指向 `/app/license`，符合列表页作为模块入口的设计。

## 风险与处理

### 风险 1：把 Demo 中的旧架构一并迁进来

原因：

- Demo 文件同时包含布局、路由和多个无关模块

处理：

- 只抽取 `LicenseManagement` 与 `LicenseDetail`
- 不迁移 `AppLayout`、`Dashboard`、`PlaceholderPage` 等已有或无关结构

### 风险 2：UI 迁移后与当前项目编码风格不一致

原因：

- Demo 使用分号和旧式 props 导航

处理：

- 在迁移时统一到当前项目的 `tsx` 风格
- 改用 `useNavigate`
- 保持视觉不变，语法与项目一致

### 风险 3：工作台或其他入口链接失效

原因：

- 当前许可证模块原本只有一个占位页

处理：

- 保证 `/app/license` 继续存在
- 新增 `/app/license/detail` 作为增量路由
- 检查工作台待办和列表页按钮跳转

## 成功标准

本次迁移完成后，满足以下条件即视为成功：

- `/app/license` 展示真实许可证管理列表页，而非占位页
- `/app/license/detail` 展示真实许可证审查详情页
- 列表页到详情页、详情页返回列表页的跳转正常
- 当前项目的整体布局、侧边栏和头部不受影响
- `lint`、`build`、编辑器诊断通过

## 实施边界

为控制本次改造范围，明确不做：

- 不新增许可证模块的嵌套路由体系
- 不引入新状态管理
- 不拆分详情页内部的 AI 卡片、文档树等子组件
- 不接入真实后端接口

本次工作的唯一目标，是在当前重构后的项目架构中，平滑接入许可证管理的列表页和详情审查页主体内容。
