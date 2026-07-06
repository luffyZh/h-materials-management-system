export type ChatMessage = {
  role: 'user' | 'ai'
  content: string
  source?: string
}

export const MOCK_TODO_LIST = [
  { id: 1, title: '核材料许可证新增申请 (企业A)', status: '待实质审查', risk: 'high', time: '剩余 2 天', path: '/app/license' },
  { id: 2, title: '东方同位素医疗公司 MUF 异常核查', status: '待现场核查', risk: 'high', time: '剩余 1 天', path: '/app/inspection/inventory/onsite' },
  { id: 3, title: '2026年第三季度视察计划', status: '待核准', risk: 'medium', time: '剩余 3 天', path: '/app/inspection/plan' },
]

export const MOCK_INVENTORY_LIST = [
  { id: 'MBA-001', company: '中核第一发电厂', material: '高浓缩铀 (HEU)', ledgerQty: '15.025 kg', physicalQty: '15.025 kg', muf: '0.000 kg', status: '正常', aiWarning: '无异常' },
  { id: 'MBA-002', company: '北方核燃料组件厂', material: '低浓缩铀 (LEU)', ledgerQty: '1250.50 kg', physicalQty: '1250.42 kg', muf: '0.08 kg', status: '预警', aiWarning: 'MUF 偏离历史均值，建议复查称重记录' },
  { id: 'MBA-003', company: '东方同位素医疗公司', material: '钚-239 (Pu)', ledgerQty: '0.500 kg', physicalQty: '0.485 kg', muf: '0.015 kg', status: '危险', aiWarning: 'MUF 超过 3σ 阈值！存在流失风险！' },
  { id: 'MBA-004', company: '南方核技术研究所', material: '天然铀 (NU)', ledgerQty: '500.00 kg', physicalQty: '500.00 kg', muf: '0.00 kg', status: '正常', aiWarning: '无异常' },
]

export const MOCK_LEDGER_HISTORY = [
  { date: '2026-07-01 10:00', type: '实物盘存 (PIT)', change: '-0.015 kg', balance: '0.485 kg', operator: '张巡查', note: '盘点发现亏空，触发MUF预警' },
  { date: '2026-06-15 14:30', type: '材料领用 (出库)', change: '-0.100 kg', balance: '0.500 kg', operator: '李研究员', note: '用于同位素靶件制备实验' },
  { date: '2026-05-20 09:15', type: '材料入库 (接收)', change: '+0.200 kg', balance: '0.600 kg', operator: '王库管', note: '接收自北方核燃料厂调拨' },
  { date: '2026-04-01 08:00', type: '期初建账', change: '+0.400 kg', balance: '0.400 kg', operator: '系统', note: '年度结转' },
]

export const MOCK_CHAT_HISTORY: ChatMessage[] = [
  { role: 'user', content: '某企业申请变更核材料用途，需要审查哪些关键材料？' },
  {
    role: 'ai',
    content:
      '根据《中华人民共和国核材料管制条例实施细则》及相关规定，变更核材料用途的审查关键材料包括：\n\n1. **变更申请报告**：需详细说明变更的具体用途及合理性。\n2. **修订后的核材料账目与衡算管理实施计划**。\n3. **修订后的核材料实物保护与保密实施计划**。\n4. **环境影响评价报告（如涉及）**。\n\n**AI 提示**：重点关注新用途是否符合国家核能发展规划，以及实物保护等级是否需要随之提升。',
    source: '《核材料管制条例实施细则》第三章 第十五条',
  },
]

export const MOCK_LICENSE_LIST = [
  {
    id: 'APP-2026-089',
    company: '东方同位素医疗公司',
    type: '新增申请',
    material: '钚-239',
    date: '2026-07-05',
    status: '待实质审查',
    aiPreCheck: '通过',
    aiRisk: '中',
  },
  {
    id: 'APP-2026-088',
    company: '北方核燃料组件厂',
    type: '变更申请',
    material: '低浓缩铀',
    date: '2026-07-04',
    status: '待形式审查',
    aiPreCheck: '材料缺失',
    aiRisk: '低',
  },
  {
    id: 'APP-2026-085',
    company: '南方核技术研究所',
    type: '延续申请',
    material: '天然铀',
    date: '2026-07-01',
    status: '已发证',
    aiPreCheck: '通过',
    aiRisk: '低',
  },
]

export const MOCK_USERS = [
  { id: 'U001', name: '张建国', account: 'zhangjg', role: '审查专家', dept: '核材料审批处', status: '正常', lastLogin: '2026-07-05 09:12' },
  { id: 'U002', name: '李明', account: 'liming', role: '现场视察员', dept: '监督检查二处', status: '正常', lastLogin: '2026-07-04 14:30' },
  { id: 'U003', name: '王院士', account: 'wangys', role: '主要研究者 (PI)', dept: '专家委员会', status: '正常', lastLogin: '2026-07-01 10:00' },
  { id: 'U004', name: '系统管理员', account: 'admin', role: '超级管理员', dept: '信息中心', status: '正常', lastLogin: '2026-07-05 11:20' },
  { id: 'U005', name: '赵企业', account: 'zhaoqy', role: '企业经办人', dept: '东方同位素公司', status: '停用', lastLogin: '2026-06-15 08:45' },
]

export const MOCK_ROLES = [
  { id: 'r1', name: '超级管理员', desc: '拥有系统所有功能的操作权限', isSystem: true },
  { id: 'r2', name: '开发者', desc: '系统维护与开发人员', isSystem: true },
  { id: 'r3', name: '中心管理员', desc: '负责管理中心事务与人员', isSystem: false },
  { id: 'r4', name: '审查专家', desc: '负责许可证的实质审查与核准', isSystem: false },
  { id: 'r5', name: '现场视察员', desc: '负责执行现场监督检查与盘存', isSystem: false },
  { id: 'r6', name: '企业经办人', desc: '企业端角色的默认权限，仅具备登录与申报能力', isSystem: true },
]

export const PERMISSION_MATRIX = [
  { module: '许可证管理', actions: ['查看', '新增', '编辑', '删除', '导入', '导出', '审批核准'] },
  { module: '监督检查', actions: ['查看', '新增', '编辑', '删除', '下发整改', '执行核查'] },
  { module: '库存管理 (MBA)', actions: ['查看', '新增', '编辑', '删除', '发起盘存'] },
  { module: '知识中心', actions: ['查看', '新增', '编辑', '删除'] },
  { module: '用户管理', actions: ['查看', '新增', '编辑', '重置密码', '停用/启用'] },
  { module: '角色管理', actions: ['查看', '新增', '编辑', '分配权限'] },
]
