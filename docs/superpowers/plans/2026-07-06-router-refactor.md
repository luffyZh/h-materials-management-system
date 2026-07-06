# 路由化与组件化最小改造 实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 将当前基于 `useState` 的单文件页面切换改造为基于 `react-router-dom` 的真实路由，并把 `App.tsx` 拆分为布局组件和页面组件，同时保持现有 UI 与 mock 行为基本不变。

**架构：** 在 `src/main.tsx` 挂载 `BrowserRouter`，在 `src/App.tsx` 建立 `/app` 布局路由和业务页面路由；将原 `App.tsx` 中的布局、占位页和具体页面分别迁移到 `layouts`、`components`、`pages` 目录。当前项目未配置测试框架，本次以 `npm run build`、`npm run lint` 和 VS Code diagnostics 作为回归验证。

**技术栈：** React 19、TypeScript、Vite、Tailwind CSS v4、react-router-dom、ESLint

---

## 文件结构

### 需要创建的文件

- `src/layouts/AppLayout.tsx`
- `src/components/layout/AppSidebar.tsx`
- `src/components/layout/AppHeader.tsx`
- `src/components/common/PlaceholderPage.tsx`
- `src/pages/dashboard/DashboardPage.tsx`
- `src/pages/license/LicensePage.tsx`
- `src/pages/inspection/InspectionPlanPage.tsx`
- `src/pages/inspection/InventoryPage.tsx`
- `src/pages/inspection/LedgerDetailPage.tsx`
- `src/pages/inspection/InspectionOnsitePage.tsx`
- `src/pages/inspection/RectificationPage.tsx`
- `src/pages/knowledge/KnowledgeCenterPage.tsx`
- `src/pages/analysis/AnalysisPage.tsx`
- `src/pages/settings/UserManagementPage.tsx`
- `src/pages/settings/RoleManagementPage.tsx`

### 需要修改的文件

- `src/main.tsx`：为应用挂载 `BrowserRouter`
- `src/App.tsx`：删除 `useState` 导航逻辑，改为声明式路由入口
- `src/App.css`：确认是否仍被引用；若未使用则清空为无副作用文件或删除引用

### 验证文件

- `src/App.tsx`
- `src/layouts/AppLayout.tsx`
- `src/components/layout/AppSidebar.tsx`
- `src/pages/inspection/InventoryPage.tsx`
- `src/pages/knowledge/KnowledgeCenterPage.tsx`

## 任务 1：建立路由入口和主布局

**文件：**
- 创建：`src/layouts/AppLayout.tsx`
- 创建：`src/components/layout/AppSidebar.tsx`
- 创建：`src/components/layout/AppHeader.tsx`
- 修改：`src/main.tsx`
- 修改：`src/App.tsx`

- [ ] **步骤 1：为布局和路由入口准备目录结构**

运行：

```bash
mkdir -p src/layouts src/components/layout src/components/common src/pages/dashboard src/pages/license src/pages/inspection src/pages/knowledge src/pages/analysis src/pages/settings
```

预期：目录创建成功，后续文件可以按模块归位。

- [ ] **步骤 2：在 `src/main.tsx` 挂载 `BrowserRouter`**

将 `src/main.tsx` 调整为：

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

- [ ] **步骤 3：提取顶栏组件 `src/components/layout/AppHeader.tsx`**

写入以下内容：

```tsx
import { Bell, Search, User } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center bg-gray-100 px-3 py-1.5 rounded-md w-64">
        <Search size={16} className="text-gray-400 mr-2" />
        <input type="text" placeholder="全局搜索..." className="bg-transparent border-none outline-none text-sm w-full" />
      </div>
      <div className="flex items-center space-x-4 text-gray-500">
        <button className="hover:text-blue-600 relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
          <User size={16} />
        </div>
      </div>
    </header>
  );
}
```

- [ ] **步骤 4：提取侧边栏组件 `src/components/layout/AppSidebar.tsx`**

实现以下结构，保留当前菜单和展开逻辑：

```tsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronDown, ChevronRight, FileCheck, LayoutDashboard, Settings, ShieldCheck, BarChart2 } from 'lucide-react';

const menuItems = [
  { path: '/app/dashboard', name: '工作台', icon: <LayoutDashboard size={20} /> },
  { path: '/app/license', name: '许可证管理', icon: <FileCheck size={20} /> },
  {
    path: '/app/inspection',
    name: '监督检查',
    icon: <ShieldCheck size={20} />,
    children: [
      { path: '/app/inspection/plan', name: '视察计划' },
      { path: '/app/inspection/inventory', name: '库存管理' },
      { path: '/app/inspection/rectification', name: '异常整改' },
    ],
  },
  { path: '/app/knowledge', name: '知识中心', icon: <BookOpen size={20} /> },
  { path: '/app/analysis', name: '数据分析', icon: <BarChart2 size={20} /> },
  {
    path: '/app/settings',
    name: '系统设置',
    icon: <Settings size={20} />,
    children: [
      { path: '/app/settings/users', name: '用户管理' },
      { path: '/app/settings/roles', name: '角色管理' },
    ],
  },
];

export default function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    '/app/inspection': true,
    '/app/settings': true,
  });

  const currentPath = location.pathname;

  // 其余 JSX 直接平移自原 AppLayout 中的 aside 区域
}
```

- [ ] **步骤 5：提取主布局 `src/layouts/AppLayout.tsx`**

写入以下结构：

```tsx
import { Outlet } from 'react-router-dom';
import AppHeader from '../components/layout/AppHeader';
import AppSidebar from '../components/layout/AppSidebar';

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-gray-100">
      <AppSidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <div className="flex-1 overflow-auto p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
```

- [ ] **步骤 6：将 `src/App.tsx` 改为纯路由配置**

重写为：

```tsx
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './pages/dashboard/DashboardPage';
import LicensePage from './pages/license/LicensePage';
import InspectionPlanPage from './pages/inspection/InspectionPlanPage';
import InventoryPage from './pages/inspection/InventoryPage';
import LedgerDetailPage from './pages/inspection/LedgerDetailPage';
import InspectionOnsitePage from './pages/inspection/InspectionOnsitePage';
import RectificationPage from './pages/inspection/RectificationPage';
import KnowledgeCenterPage from './pages/knowledge/KnowledgeCenterPage';
import AnalysisPage from './pages/analysis/AnalysisPage';
import UserManagementPage from './pages/settings/UserManagementPage';
import RoleManagementPage from './pages/settings/RoleManagementPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/app" element={<AppLayout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="license" element={<LicensePage />} />
        <Route path="inspection/plan" element={<InspectionPlanPage />} />
        <Route path="inspection/inventory" element={<InventoryPage />} />
        <Route path="inspection/inventory/ledger" element={<LedgerDetailPage />} />
        <Route path="inspection/inventory/onsite" element={<InspectionOnsitePage />} />
        <Route path="inspection/rectification" element={<RectificationPage />} />
        <Route path="knowledge" element={<KnowledgeCenterPage />} />
        <Route path="analysis" element={<AnalysisPage />} />
        <Route path="settings/users" element={<UserManagementPage />} />
        <Route path="settings/roles" element={<RoleManagementPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
    </Routes>
  );
}
```

- [ ] **步骤 7：运行构建，确认路由骨架文件引用完整**

运行：

```bash
npm run build
```

预期：如果页面文件尚未创建，会报缺少模块；记录缺失文件清单，进入下一任务继续补齐。

- [ ] **步骤 8：Commit**

```bash
git add src/main.tsx src/App.tsx src/layouts/AppLayout.tsx src/components/layout/AppHeader.tsx src/components/layout/AppSidebar.tsx
git commit -m "refactor: add router shell and app layout"
```

## 任务 2：提取公共占位组件和工作台页面

**文件：**
- 创建：`src/components/common/PlaceholderPage.tsx`
- 创建：`src/pages/dashboard/DashboardPage.tsx`
- 创建：`src/pages/license/LicensePage.tsx`
- 创建：`src/pages/inspection/InspectionPlanPage.tsx`
- 创建：`src/pages/inspection/RectificationPage.tsx`
- 创建：`src/pages/analysis/AnalysisPage.tsx`

- [ ] **步骤 1：提取公共占位组件**

从原 `App.tsx` 平移 `PlaceholderPage`，写入：

```tsx
import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

type PlaceholderPageProps = {
  title: string;
  icon: ReactNode;
  features: string[];
};

export default function PlaceholderPage({ title, icon, features }: PlaceholderPageProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gray-50/50 p-6">
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 mb-6 border border-gray-100">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-sm text-gray-500 mb-8">此模块的二级页面已构建完毕，等待填充具体业务组件。</p>
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
        <div className="p-6">
          <div className="flex items-center text-sm text-gray-500 mb-6 font-medium">
            <Check size={16} className="mr-2" />
            <span>本页面包含功能模块</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center bg-gray-50/80 rounded-lg p-4 border border-gray-50">
                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center mr-3 shadow-sm border border-gray-100">
                  <Check size={12} className="text-blue-600" strokeWidth={3} />
                </div>
                <span className="text-gray-700 text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **步骤 2：提取工作台页面**

从原 `Dashboard` 平移到 `src/pages/dashboard/DashboardPage.tsx`，将 `navigate` 回调改为 `useNavigate`：

```tsx
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, BookOpen, MessageSquare, Settings, ShieldCheck, User, FileText } from 'lucide-react';

const MOCK_TODO_LIST = [
  { id: 1, title: '核材料许可证新增申请 (企业A)', status: '待实质审查', risk: 'high', time: '剩余 2 天', path: '/app/license' },
  { id: 2, title: '东方同位素医疗公司 MUF 异常核查', status: '待现场核查', risk: 'high', time: '剩余 1 天', path: '/app/inspection/inventory/onsite' },
  { id: 3, title: '2026年第三季度视察计划', status: '待核准', risk: 'medium', time: '剩余 3 天', path: '/app/inspection/plan' },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  return <div>{/* 其余 JSX 直接平移原 Dashboard 内容 */}</div>;
}
```

- [ ] **步骤 3：创建四个占位页包装文件**

为以下页面分别创建简单包装组件：

```tsx
import { FileCheck } from 'lucide-react';
import PlaceholderPage from '../../components/common/PlaceholderPage';

export default function LicensePage() {
  return (
    <PlaceholderPage
      title="许可证管理"
      icon={<FileCheck size={32} />}
      features={['许可证申请 (新增/变更/延续/注销)', 'AI 智能预审 (形式审查)', '专家实质审查 (法规比对)', '许可证发证与制证管理']}
    />
  );
}
```

同样模式创建：

- `InspectionPlanPage.tsx`
- `RectificationPage.tsx`
- `AnalysisPage.tsx`

标题、图标、`features` 必须与原 `App.tsx` 中对应配置一致。

- [ ] **步骤 4：运行构建，确认占位页和工作台已接通**

运行：

```bash
npm run build
```

预期：若 inspection、knowledge、settings 页面缺失，构建仍会提示缺少模块；确认当前新建文件均被成功解析。

- [ ] **步骤 5：Commit**

```bash
git add src/components/common/PlaceholderPage.tsx src/pages/dashboard/DashboardPage.tsx src/pages/license/LicensePage.tsx src/pages/inspection/InspectionPlanPage.tsx src/pages/inspection/RectificationPage.tsx src/pages/analysis/AnalysisPage.tsx
git commit -m "refactor: extract dashboard and placeholder pages"
```

## 任务 3：提取监督检查与知识中心页面

**文件：**
- 创建：`src/pages/inspection/InventoryPage.tsx`
- 创建：`src/pages/inspection/LedgerDetailPage.tsx`
- 创建：`src/pages/inspection/InspectionOnsitePage.tsx`
- 创建：`src/pages/knowledge/KnowledgeCenterPage.tsx`

- [ ] **步骤 1：提取库存管理页面**

从原 `InventoryManagement` 平移到 `InventoryPage.tsx`，将 `navigate` 回调替换为 `useNavigate`：

```tsx
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, History, MapPin, RefreshCw } from 'lucide-react';

const MOCK_INVENTORY_LIST = [
  { id: 'MBA-001', company: '中核第一发电厂', material: '高浓缩铀 (HEU)', ledgerQty: '15.025 kg', physicalQty: '15.025 kg', muf: '0.000 kg', status: '正常', aiWarning: '无异常' },
  { id: 'MBA-002', company: '北方核燃料组件厂', material: '低浓缩铀 (LEU)', ledgerQty: '1250.50 kg', physicalQty: '1250.42 kg', muf: '0.08 kg', status: '预警', aiWarning: 'MUF 偏离历史均值，建议复查称重记录' },
];

export default function InventoryPage() {
  const navigate = useNavigate();
  return <div>{/* 原 InventoryManagement JSX */}</div>;
}
```

- [ ] **步骤 2：提取台账详情页面**

创建 `LedgerDetailPage.tsx`，保留台账历史数据和返回按钮逻辑：

```tsx
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, History } from 'lucide-react';

export default function LedgerDetailPage() {
  const navigate = useNavigate();
  return <div>{/* 原 LedgerDetail JSX，返回到 /app/inspection/inventory */}</div>;
}
```

- [ ] **步骤 3：提取现场核查页面**

创建 `InspectionOnsitePage.tsx`：

```tsx
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowLeft, Camera, FileCheck, Send } from 'lucide-react';

export default function InspectionOnsitePage() {
  const navigate = useNavigate();
  return <div>{/* 原 InspectionOnsite JSX，返回到 /app/inspection/inventory */}</div>;
}
```

若原页面未使用 `Camera` 等图标，以原文件实际使用的图标 import 为准，不要新增无用 import。

- [ ] **步骤 4：提取知识中心页面**

创建 `KnowledgeCenterPage.tsx`，直接平移 `KnowledgeCenter` 的 JSX 和局部状态：

```tsx
import { useState } from 'react';
import { Bot, Lock, Plus, Send, Trash2 } from 'lucide-react';

const MOCK_CHAT_HISTORY = [
  { role: 'user', content: '某企业申请变更核材料用途，需要审查哪些关键材料？' },
  { role: 'ai', content: '根据《中华人民共和国核材料管制条例实施细则》及相关规定...', source: '《核材料管制条例实施细则》第三章 第十五条' },
];

export default function KnowledgeCenterPage() {
  const [message, setMessage] = useState('');
  return <div>{/* 原 KnowledgeCenter JSX */}</div>;
}
```

- [ ] **步骤 5：运行构建，确认 inspection 和 knowledge 路由可编译**

运行：

```bash
npm run build
```

预期：settings 页面尚未创建时，构建可能继续报缺少模块；此时应只剩 `UserManagementPage` 与 `RoleManagementPage` 两个缺失入口。

- [ ] **步骤 6：Commit**

```bash
git add src/pages/inspection/InventoryPage.tsx src/pages/inspection/LedgerDetailPage.tsx src/pages/inspection/InspectionOnsitePage.tsx src/pages/knowledge/KnowledgeCenterPage.tsx
git commit -m "refactor: extract inspection and knowledge pages"
```

## 任务 4：提取系统设置页面并清理旧 `App.tsx`

**文件：**
- 创建：`src/pages/settings/UserManagementPage.tsx`
- 创建：`src/pages/settings/RoleManagementPage.tsx`
- 修改：`src/App.tsx`
- 修改：`src/App.css`

- [ ] **步骤 1：提取用户管理页面**

从原 `UserManagement` 平移到 `UserManagementPage.tsx`，保留用户 mock 数据和表格结构：

```tsx
import { Edit, Plus, RefreshCw, Search } from 'lucide-react';

const MOCK_USERS = [
  { id: 'U001', name: '张建国', account: 'zhangjg', role: '审查专家', dept: '核材料审批处', status: '正常', lastLogin: '2026-07-05 09:12' },
  { id: 'U002', name: '李明', account: 'liming', role: '现场视察员', dept: '监督检查二处', status: '正常', lastLogin: '2026-07-04 14:30' },
];

export default function UserManagementPage() {
  return <div>{/* 原 UserManagement JSX */}</div>;
}
```

- [ ] **步骤 2：提取角色管理页面**

从原 `RoleManagement` 平移到 `RoleManagementPage.tsx`：

```tsx
import { Edit, Plus, ShieldCheck } from 'lucide-react';

const MOCK_ROLES = [
  { id: 'r1', name: '超级管理员', desc: '拥有系统所有功能的操作权限', isSystem: true },
  { id: 'r2', name: '开发者', desc: '系统维护与开发人员', isSystem: true },
];

const PERMISSION_MATRIX = [
  { module: '许可证管理', actions: ['查看', '新增', '编辑', '删除', '导入', '导出', '审批核准'] },
];

export default function RoleManagementPage() {
  return <div>{/* 原 RoleManagement JSX */}</div>;
}
```

- [ ] **步骤 3：将 `src/App.tsx` 缩减为仅包含路由和 import**

检查 `src/App.tsx` 不再保留以下内容：

```tsx
const [currentPath, setCurrentPath] = useState('/app/dashboard');

const navigate = (path: string) => {
  setCurrentPath(path);
};
```

同时删除页面组件、假数据和布局的旧内联定义，只保留路由表。

- [ ] **步骤 4：处理 `src/App.css`**

检查 `src/App.css` 是否还被导入：

```bash
grep -R "App.css" -n src
```

预期：

- 若没有任何引用，则不需要修改
- 若仍有引用，则删除引用或将文件内容清空，确保不会引入 Vite 模板默认样式副作用

- [ ] **步骤 5：运行 lint 和 build 完整验证**

运行：

```bash
npm run lint
npm run build
```

预期：

- `npm run lint` 通过，无未使用 import、未定义变量或 hooks 违规
- `npm run build` 通过，所有页面模块均能编译

- [ ] **步骤 6：使用编辑器诊断检查最近改动文件**

重点检查：

- `src/App.tsx`
- `src/layouts/AppLayout.tsx`
- `src/components/layout/AppSidebar.tsx`
- `src/pages/inspection/InventoryPage.tsx`
- `src/pages/knowledge/KnowledgeCenterPage.tsx`

预期：无新的 TypeScript 或 ESLint 报错。

- [ ] **步骤 7：Commit**

```bash
git add src/App.tsx src/App.css src/pages/settings/UserManagementPage.tsx src/pages/settings/RoleManagementPage.tsx
git commit -m "refactor: finish route-based page extraction"
```

## 任务 5：人工回归检查

**文件：**
- 修改：无
- 测试：本地运行应用进行页面级回归

- [ ] **步骤 1：启动开发环境**

运行：

```bash
npm run dev
```

预期：Vite 正常启动并输出本地访问地址。

- [ ] **步骤 2：检查默认重定向**

在浏览器打开 `/`，预期自动跳转到 `/app/dashboard`。

- [ ] **步骤 3：检查菜单导航和高亮**

逐项点击：

- 工作台
- 许可证管理
- 视察计划
- 库存管理
- 异常整改
- 知识中心
- 数据分析
- 用户管理
- 角色管理

预期：

- 地址栏路径与页面一致
- 左侧菜单高亮正确
- `库存管理` 在访问 `/app/inspection/inventory/ledger` 与 `/app/inspection/inventory/onsite` 时仍保持子菜单高亮

- [ ] **步骤 4：检查页面内跳转按钮**

重点点击：

- 工作台待办列表中的标题和“立即处理”
- 工作台快捷入口卡片
- 库存页中进入台账详情与现场核查的按钮
- 台账详情和现场核查页中的返回按钮

预期：所有按钮跳转到原设计指定路径，不出现空白页。

- [ ] **步骤 5：Commit**

```bash
git add .
git commit -m "test: verify route navigation flow"
```

## 自检结果

- 规格覆盖度：已覆盖路由接入、布局拆分、页面拆分、旧逻辑清理、lint/build 验证、人工导航验证
- 占位符扫描：计划中未使用“TODO”“待定”“后续实现”等占位描述；所有新增文件、命令和关键代码结构均已给出
- 类型一致性：统一使用 `DashboardPage`、`InventoryPage`、`RoleManagementPage` 等命名；统一采用 `useNavigate` 和 `BrowserRouter`；统一路由前缀为 `/app`

计划已完成并保存到 `docs/superpowers/plans/2026-07-06-router-refactor.md`。两种执行方式：

**1. 子代理驱动（推荐）** - 每个任务调度一个新的子代理，任务间进行审查，快速迭代

**2. 内联执行** - 在当前会话中使用 executing-plans 执行任务，批量执行并设有检查点

选哪种方式？
