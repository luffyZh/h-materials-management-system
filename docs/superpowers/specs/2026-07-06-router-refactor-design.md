# 路由化与组件化最小改造设计

## 背景

当前项目的页面切换全部集中在 `src/App.tsx` 中，通过 `useState` 维护 `currentPath`，再使用条件渲染切换页面。这种方式适合早期原型，但存在以下问题：

- 浏览器地址栏不会同步页面状态，刷新后无法保持当前页面
- 无法直接通过 URL 访问具体页面
- `App.tsx` 同时承载布局、菜单、页面、假数据和导航逻辑，职责过多
- 后续继续增加页面时，维护成本会快速升高

本次改造目标是采用最小改造方案，在尽量不改变现有 UI 和业务内容的前提下，将项目改造成基于 `react-router-dom` 的路由模式，并完成基础组件化拆分。

## 范围

本次改造包含：

- 引入 `BrowserRouter`
- 用真实路由替换 `useState + currentPath`
- 将主框架拆分为布局组件
- 将当前页面从 `App.tsx` 中拆分到 `pages`
- 保留现有页面结构、文案、样式和 mock 数据表现

本次改造不包含：

- 重新设计 UI
- 引入全局状态管理
- 深度抽象通用业务组件
- 改造为真实后端接口
- 重做 mock 数据结构

## 方案选择

已确认采用 `方案 A`：

- 使用 `BrowserRouter`
- 采用 layout 路由模式
- 保留当前页面 UI，不做大幅重构
- 优先完成从单文件原型到基础路由化项目结构的迁移

不采用 `HashRouter`，除非后续部署环境无法支持 history fallback，出现刷新 404 问题时再降级切换。

## 目标结构

改造后的最小目录结构如下：

```text
src/
├── App.tsx
├── main.tsx
├── index.css
├── layouts/
│   └── AppLayout.tsx
├── components/
│   ├── common/
│   │   └── PlaceholderPage.tsx
│   └── layout/
│       ├── AppHeader.tsx
│       └── AppSidebar.tsx
└── pages/
    ├── dashboard/
    │   └── DashboardPage.tsx
    ├── license/
    │   └── LicensePage.tsx
    ├── inspection/
    │   ├── InspectionPlanPage.tsx
    │   ├── InventoryPage.tsx
    │   ├── LedgerDetailPage.tsx
    │   ├── InspectionOnsitePage.tsx
    │   └── RectificationPage.tsx
    ├── knowledge/
    │   └── KnowledgeCenterPage.tsx
    ├── analysis/
    │   └── AnalysisPage.tsx
    └── settings/
        ├── UserManagementPage.tsx
        └── RoleManagementPage.tsx
```

说明：

- `App.tsx` 只保留路由定义
- `AppLayout.tsx` 负责页面主框架和 `Outlet`
- `AppSidebar.tsx` 和 `AppHeader.tsx` 承担布局内的导航和顶栏
- `pages` 下每个页面文件先承接当前 JSX，尽量平移现有代码
- `PlaceholderPage.tsx` 抽成公共占位组件，复用现有占位页展示逻辑

## 路由设计

目标路由表如下：

```text
/                       -> 重定向到 /app/dashboard
/app                    -> 主布局路由
/app/dashboard          -> 工作台
/app/license            -> 许可证管理
/app/inspection/plan    -> 视察计划
/app/inspection/inventory -> 库存管理
/app/inspection/inventory/ledger -> 台账详情
/app/inspection/inventory/onsite -> 现场核查
/app/inspection/rectification -> 异常整改
/app/knowledge          -> 知识中心
/app/analysis           -> 数据分析
/app/settings/users     -> 用户管理
/app/settings/roles     -> 角色管理
```

设计原则：

- 顶层访问 `/` 自动跳转到默认首页 `/app/dashboard`
- 所有后台页面都挂在 `/app` 布局路由之下
- 当前已有的伪路径全部保留，降低迁移成本
- 菜单激活状态根据 `location.pathname` 判断

## 组件边界

### App.tsx

职责：

- 定义 `Routes`
- 定义 `Navigate` 默认跳转
- 将页面组件挂载到布局路由下

不再负责：

- 页面状态切换
- 菜单高亮判断
- 页面 JSX 内容承载

### AppLayout.tsx

职责：

- 渲染后台整体布局
- 组织左侧导航、顶部栏和内容区
- 通过 `Outlet` 渲染页面内容

保留逻辑：

- 布局层级结构
- 滚动区域与内容区样式

### AppSidebar.tsx

职责：

- 渲染菜单
- 管理可展开菜单的本地展开状态
- 根据当前路由高亮一级和二级菜单
- 触发页面跳转

实现方式：

- 使用 `useLocation` 获取当前路径
- 使用 `useNavigate` 执行跳转
- 保留当前菜单结构和交互反馈

### AppHeader.tsx

职责：

- 渲染搜索栏、通知按钮和用户头像
- 保留现有展示逻辑，不引入新的业务状态

### 页面组件

页面组件职责：

- 承接原 `App.tsx` 中对应页面的 JSX
- 在页面内部使用 `useNavigate` 替代原先的 `navigate` 回调
- 继续使用本页局部状态和 mock 数据

本次不会进一步拆分页面内部复杂子组件，避免最小改造演变为大重构。

## 迁移策略

### 第一步：接入路由

- 在 `src/main.tsx` 中引入 `BrowserRouter`
- 在 `src/App.tsx` 中定义路由树

### 第二步：拆分布局

- 从当前 `App.tsx` 中提取 `AppLayout`
- 将左侧菜单提取为 `AppSidebar`
- 将顶部区域提取为 `AppHeader`

### 第三步：拆分页面

- 按页面维度将当前 JSX 平移到 `pages`
- 原有页面逻辑尽量保持不动
- 页面内部通过 `useNavigate` 跳转到既有路径

### 第四步：清理旧逻辑

- 删除 `currentPath`
- 删除 `navigate(path) => setCurrentPath(path)` 逻辑
- 删除大量条件渲染块

### 第五步：验证

- 校验所有页面都可通过 URL 正常访问
- 校验菜单高亮与展开行为正确
- 校验页面内跳转按钮仍然可用
- 运行构建和诊断，修复类型或 lint 问题

## 页面映射

现有页面迁移关系如下：

- `Dashboard` -> `DashboardPage.tsx`
- `PlaceholderPage` 用于：
  - `LicensePage.tsx`
  - `InspectionPlanPage.tsx`
  - `RectificationPage.tsx`
  - `AnalysisPage.tsx`
- `InventoryManagement` -> `InventoryPage.tsx`
- `LedgerDetail` -> `LedgerDetailPage.tsx`
- `InspectionOnsite` -> `InspectionOnsitePage.tsx`
- `KnowledgeCenter` -> `KnowledgeCenterPage.tsx`
- `UserManagement` -> `UserManagementPage.tsx`
- `RoleManagement` -> `RoleManagementPage.tsx`

## 风险与处理

### 风险 1：刷新页面 404

原因：

- `BrowserRouter` 依赖服务器对 history 路由的回退支持

处理：

- 开发环境中 Vite 默认可正常工作
- 若后续部署环境刷新报 404，再改用 `HashRouter`

### 风险 2：菜单高亮与原逻辑不一致

原因：

- 原逻辑使用 `currentPath.startsWith(...)`

处理：

- 在 `AppSidebar` 中保持相同匹配规则
- 尤其保证 `/app/inspection/inventory/ledger` 与 `/app/inspection/inventory/onsite` 仍归属“库存管理”

### 风险 3：拆分后 import 关系复杂

原因：

- 当前全部逻辑集中在单文件，拆分后需要重新组织图标和 mock 数据引用

处理：

- 本次先接受页面文件中局部保留相关 mock 数据
- 后续如有需要，再单独做数据和类型抽离

## 成功标准

改造完成后，满足以下标准即视为成功：

- 地址栏 URL 能真实反映当前页面
- 刷新页面后仍停留在当前路由
- 左侧菜单和页面内跳转行为与当前原型一致
- `App.tsx` 不再承载大段页面 JSX
- 主要页面已拆分到独立文件中
- 项目可以正常运行并通过基础构建检查

## 实施边界

为了控制改造成本，本次明确不做以下内容：

- 不为每个页面继续拆解更细粒度子组件
- 不引入状态管理或数据获取层
- 不改变视觉样式结构
- 不在本次内处理所有潜在复用组件抽象

这保证本次工作聚焦于“从单文件原型迁移到可继续演进的路由化基础结构”。
