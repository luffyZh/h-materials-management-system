import { AlertTriangle, BarChart2, FileCheck, ShieldCheck } from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { PlaceholderPage } from '../components/PlaceholderPage'
import { AppLayout } from '../layouts/AppLayout'
import { Dashboard } from '../pages/Dashboard'
import { InspectionOnsite } from '../pages/InspectionOnsite'
import { InventoryManagement } from '../pages/InventoryManagement'
import { KnowledgeCenter } from '../pages/KnowledgeCenter'
import { LedgerDetail } from '../pages/LedgerDetail'
import { RoleManagement } from '../pages/RoleManagement'
import { UserManagement } from '../pages/UserManagement'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route
          path="license"
          element={
            <PlaceholderPage
              title="许可证管理"
              icon={<FileCheck size={32} />}
              features={[
                '许可证申请 (新增/变更/延续/注销)',
                'AI 智能预审 (形式审查)',
                '专家实质审查 (法规比对)',
                '许可证发证与制证管理',
              ]}
            />
          }
        />
        <Route path="inspection" element={<Navigate to="plan" replace />} />
        <Route
          path="inspection/plan"
          element={
            <PlaceholderPage
              title="视察计划"
              icon={<ShieldCheck size={32} />}
              features={['年度/季度视察计划制定', '视察任务分配与下发', '视察路线与检查单配置', '历史计划归档与分析']}
            />
          }
        />
        <Route path="inspection/inventory" element={<InventoryManagement />} />
        <Route path="inspection/inventory/ledger" element={<LedgerDetail />} />
        <Route path="inspection/inventory/onsite" element={<InspectionOnsite />} />
        <Route
          path="inspection/rectification"
          element={
            <PlaceholderPage
              title="异常整改"
              icon={<AlertTriangle size={32} />}
              features={['整改通知书下发', '企业整改方案提交', '整改复查与现场验收', '逾期未整改智能预警']}
            />
          }
        />
        <Route path="knowledge" element={<KnowledgeCenter />} />
        <Route
          path="analysis"
          element={
            <PlaceholderPage
              title="数据分析"
              icon={<BarChart2 size={32} />}
              features={[
                '许可证业务量统计 (日/月/年)',
                '核材料库存趋势与 MUF 分析',
                '企业安全风险动态评分模型',
                '全国核材料分布热力图',
              ]}
            />
          }
        />
        <Route path="settings" element={<Navigate to="users" replace />} />
        <Route path="settings/users" element={<UserManagement />} />
        <Route path="settings/roles" element={<RoleManagement />} />
      </Route>
      <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
    </Routes>
  )
}
