# 许可证模块主体页面迁移 实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 将 Demo 中的许可证列表页和详情审查页迁移到当前路由化项目中，并接入 `/app/license` 与 `/app/license/detail`。

**架构：** 保持当前 `AppLayout + routes.tsx + pages/*` 架构不变，只新增两个许可证页面文件，并在 `mock.ts` 中补充许可证数据。现有左侧菜单继续以 `/app/license` 作为模块入口，详情页作为新增子路由接入。

**技术栈：** React 19、TypeScript、Vite、react-router-dom、lucide-react、Tailwind CSS v4

---

## 文件结构

### 需要创建的文件

- `src/pages/LicenseManagement.tsx`
- `src/pages/LicenseDetail.tsx`

### 需要修改的文件

- `src/data/mock.ts`：新增许可证列表 mock 数据
- `src/router/routes.tsx`：替换 `/app/license` 占位页并新增 `/app/license/detail`
- `src/pages/Dashboard.tsx`：仅在需要时调整许可证待办跳转兼容

### 验证文件

- `src/pages/LicenseManagement.tsx`
- `src/pages/LicenseDetail.tsx`
- `src/router/routes.tsx`
- `src/data/mock.ts`

## 任务 1：补充许可证数据并创建列表页

**文件：**
- 创建：`src/pages/LicenseManagement.tsx`
- 修改：`src/data/mock.ts`

- [ ] **步骤 1：在 `src/data/mock.ts` 中新增许可证列表数据**

新增如下数据结构：

```ts
export const MOCK_LICENSE_LIST = [
  { id: 'APP-2026-089', company: '东方同位素医疗公司', type: '新增申请', material: '钚-239', date: '2026-07-05', status: '待实质审查', aiPreCheck: '通过', aiRisk: '中' },
  { id: 'APP-2026-088', company: '北方核燃料组件厂', type: '变更申请', material: '低浓缩铀', date: '2026-07-04', status: '待形式审查', aiPreCheck: '材料缺失', aiRisk: '低' },
  { id: 'APP-2026-085', company: '南方核技术研究所', type: '延续申请', material: '天然铀', date: '2026-07-01', status: '已发证', aiPreCheck: '通过', aiRisk: '低' },
]
```

- [ ] **步骤 2：创建 `src/pages/LicenseManagement.tsx`**

页面采用当前项目代码风格，使用 `useNavigate` 替换旧的 `navigate` props，核心结构如下：

```tsx
import { CheckCircle, Search, XCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MOCK_LICENSE_LIST } from '../data/mock'

export function LicenseManagement() {
  const navigate = useNavigate()

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* 标题区、筛选区、表格区 */}
    </div>
  )
}
```

表格按钮行为：

```tsx
<button
  type="button"
  onClick={() => navigate('/app/license/detail')}
  className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded transition font-medium text-xs"
>
  {item.status.includes('待') ? '办理审查' : '查看详情'}
</button>
```

- [ ] **步骤 3：运行 lint 验证新页面和 mock 数据**

运行：

```bash
npm run lint
```

预期：无未使用 import、无类型错误、无格式导致的 ESLint 报错。

## 任务 2：创建详情审查页并接入路由

**文件：**
- 创建：`src/pages/LicenseDetail.tsx`
- 修改：`src/router/routes.tsx`

- [ ] **步骤 1：创建 `src/pages/LicenseDetail.tsx`**

保留 Demo 中的三栏布局与 `activeDoc` 状态，改为当前项目风格：

```tsx
import { useState } from 'react'
import { Activity, AlertCircle, ArrowLeft, Bot, CheckCircle, FileText, FileWarning } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const docs = [
  { id: 'doc1', name: '1. 核材料许可证申请表.pdf', status: 'ok' },
  { id: 'doc2', name: '2. 核材料实物保护计划.docx', status: 'warning' },
  { id: 'doc3', name: '3. 核材料账目与衡算计划.docx', status: 'ok' },
  { id: 'doc4', name: '4. 营业执照副本复印件.pdf', status: 'ok' },
]

export function LicenseDetail() {
  const navigate = useNavigate()
  const [activeDoc, setActiveDoc] = useState('doc2')
  return <div>{/* 头部信息 + 三栏式审查区 */}</div>
}
```

返回按钮行为：

```tsx
<button
  type="button"
  onClick={() => navigate('/app/license')}
  className="p-2 bg-gray-50 border rounded-full hover:bg-gray-100 text-gray-600"
>
  <ArrowLeft size={18} />
</button>
```

- [ ] **步骤 2：修改 `src/router/routes.tsx`**

将许可证路由替换为真实页面：

```tsx
import { LicenseDetail } from '../pages/LicenseDetail'
import { LicenseManagement } from '../pages/LicenseManagement'
```

并更新路由：

```tsx
<Route path="license" element={<LicenseManagement />} />
<Route path="license/detail" element={<LicenseDetail />} />
```

删除原 `PlaceholderPage` 的许可证配置。

- [ ] **步骤 3：运行构建验证路由接线**

运行：

```bash
npm run build
```

预期：构建通过，`/app/license` 与 `/app/license/detail` 对应页面模块均被成功编译。

## 任务 3：回归验证与诊断检查

**文件：**
- 修改：`src/pages/Dashboard.tsx`（如需）
- 测试：本地 lint、build、编辑器诊断

- [ ] **步骤 1：检查工作台许可证入口是否仍然合理**

确认 `src/pages/Dashboard.tsx` 中许可证待办仍跳转到 `/app/license`，不强制改为详情页。

- [ ] **步骤 2：运行完整验证**

运行：

```bash
npm run lint
npm run build
```

预期：

- `lint` 通过
- `build` 通过

- [ ] **步骤 3：使用编辑器诊断检查新增文件**

重点检查：

- `src/pages/LicenseManagement.tsx`
- `src/pages/LicenseDetail.tsx`
- `src/router/routes.tsx`
- `src/data/mock.ts`

预期：无新的 TypeScript 或 ESLint 诊断。

## 自检结果

- 规格覆盖度：已覆盖列表页迁移、详情页迁移、路由接入、mock 数据补充和最终验证
- 占位符扫描：计划中无待定项、无 TODO、无模糊步骤
- 类型一致性：统一使用 `LicenseManagement`、`LicenseDetail`、`MOCK_LICENSE_LIST` 命名，并统一采用 `useNavigate`
