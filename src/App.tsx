import { useState } from 'react';
import { LayoutDashboard, FileText, ShieldCheck, BookOpen, BarChart2, Settings, Bell, Search, User, ChevronRight, ChevronDown, FileCheck, AlertTriangle, MessageSquare, Plus, Bot, MapPin, Activity, XCircle, ArrowLeft, History, Send, Trash2, Lock, RefreshCw, Edit, Check } from 'lucide-react';

// --- 模拟数据 ---
const MOCK_TODO_LIST = [
  { id: 1, title: '核材料许可证新增申请 (企业A)', status: '待实质审查', risk: 'high', time: '剩余 2 天', path: '/app/license' },
  { id: 2, title: '东方同位素医疗公司 MUF 异常核查', status: '待现场核查', risk: 'high', time: '剩余 1 天', path: '/app/inspection/inventory/onsite' },
  { id: 3, title: '2026年第三季度视察计划', status: '待核准', risk: 'medium', time: '剩余 3 天', path: '/app/inspection/plan' },
];

const MOCK_INVENTORY_LIST = [
  { id: 'MBA-001', company: '中核第一发电厂', material: '高浓缩铀 (HEU)', ledgerQty: '15.025 kg', physicalQty: '15.025 kg', muf: '0.000 kg', status: '正常', aiWarning: '无异常' },
  { id: 'MBA-002', company: '北方核燃料组件厂', material: '低浓缩铀 (LEU)', ledgerQty: '1250.50 kg', physicalQty: '1250.42 kg', muf: '0.08 kg', status: '预警', aiWarning: 'MUF 偏离历史均值，建议复查称重记录' },
  { id: 'MBA-003', company: '东方同位素医疗公司', material: '钚-239 (Pu)', ledgerQty: '0.500 kg', physicalQty: '0.485 kg', muf: '0.015 kg', status: '危险', aiWarning: 'MUF 超过 3σ 阈值！存在流失风险！' },
  { id: 'MBA-004', company: '南方核技术研究所', material: '天然铀 (NU)', ledgerQty: '500.00 kg', physicalQty: '500.00 kg', muf: '0.00 kg', status: '正常', aiWarning: '无异常' },
];

const MOCK_LEDGER_HISTORY = [
  { date: '2026-07-01 10:00', type: '实物盘存 (PIT)', change: '-0.015 kg', balance: '0.485 kg', operator: '张巡查', note: '盘点发现亏空，触发MUF预警' },
  { date: '2026-06-15 14:30', type: '材料领用 (出库)', change: '-0.100 kg', balance: '0.500 kg', operator: '李研究员', note: '用于同位素靶件制备实验' },
  { date: '2026-05-20 09:15', type: '材料入库 (接收)', change: '+0.200 kg', balance: '0.600 kg', operator: '王库管', note: '接收自北方核燃料厂调拨' },
  { date: '2026-04-01 08:00', type: '期初建账', change: '+0.400 kg', balance: '0.400 kg', operator: '系统', note: '年度结转' },
];

const MOCK_CHAT_HISTORY = [
  { role: 'user', content: '某企业申请变更核材料用途，需要审查哪些关键材料？' },
  { role: 'ai', content: '根据《中华人民共和国核材料管制条例实施细则》及相关规定，变更核材料用途的审查关键材料包括：\n\n1. **变更申请报告**：需详细说明变更的具体用途及合理性。\n2. **修订后的核材料账目与衡算管理实施计划**。\n3. **修订后的核材料实物保护与保密实施计划**。\n4. **环境影响评价报告（如涉及）**。\n\n**AI 提示**：重点关注新用途是否符合国家核能发展规划，以及实物保护等级是否需要随之提升。', source: '《核材料管制条例实施细则》第三章 第十五条' }
];

const MOCK_USERS = [
  { id: 'U001', name: '张建国', account: 'zhangjg', role: '审查专家', dept: '核材料审批处', status: '正常', lastLogin: '2026-07-05 09:12' },
  { id: 'U002', name: '李明', account: 'liming', role: '现场视察员', dept: '监督检查二处', status: '正常', lastLogin: '2026-07-04 14:30' },
  { id: 'U003', name: '王院士', account: 'wangys', role: '主要研究者 (PI)', dept: '专家委员会', status: '正常', lastLogin: '2026-07-01 10:00' },
  { id: 'U004', name: '系统管理员', account: 'admin', role: '超级管理员', dept: '信息中心', status: '正常', lastLogin: '2026-07-05 11:20' },
  { id: 'U005', name: '赵企业', account: 'zhaoqy', role: '企业经办人', dept: '东方同位素公司', status: '停用', lastLogin: '2026-06-15 08:45' },
];

const MOCK_ROLES = [
  { id: 'r1', name: '超级管理员', desc: '拥有系统所有功能的操作权限', isSystem: true },
  { id: 'r2', name: '开发者', desc: '系统维护与开发人员', isSystem: true },
  { id: 'r3', name: '中心管理员', desc: '负责管理中心事务与人员', isSystem: false },
  { id: 'r4', name: '审查专家', desc: '负责许可证的实质审查与核准', isSystem: false },
  { id: 'r5', name: '现场视察员', desc: '负责执行现场监督检查与盘存', isSystem: false },
  { id: 'r6', name: '企业经办人', desc: '企业端角色的默认权限，仅具备登录与申报能力', isSystem: true },
];

const PERMISSION_MATRIX = [
  { module: '许可证管理', actions: ['查看', '新增', '编辑', '删除', '导入', '导出', '审批核准'] },
  { module: '监督检查', actions: ['查看', '新增', '编辑', '删除', '下发整改', '执行核查'] },
  { module: '库存管理 (MBA)', actions: ['查看', '新增', '编辑', '删除', '发起盘存'] },
  { module: '知识中心', actions: ['查看', '新增', '编辑', '删除'] },
  { module: '用户管理', actions: ['查看', '新增', '编辑', '重置密码', '停用/启用'] },
  { module: '角色管理', actions: ['查看', '新增', '编辑', '分配权限'] },
];

// --- 组件：内部系统布局 ---
const AppLayout = ({ children, currentPath, navigate }: { children: React.ReactNode, currentPath: string, navigate: (path: string) => void }) => {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    '/app/inspection': true,
    '/app/settings': true
  });

  const toggleMenu = (path: string) => {
    setExpandedMenus(prev => ({ ...prev, [path]: !prev[path] }));
  };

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
      ]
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
      ]
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-4 flex items-center space-x-2 text-white border-b border-slate-800">
          <ShieldCheck size={24} className="text-blue-500" />
          <span className="font-bold text-lg truncate">H材料管理平台</span>
        </div>
        <nav className="flex-1 py-4 overflow-y-auto">
          {menuItems.map((item) => {
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedMenus[item.path];
            const isActive = currentPath === item.path || (!hasChildren && currentPath.startsWith(item.path));
            const isChildActive = hasChildren && item.children!.some(child => currentPath.startsWith(child.path));

            return (
              <div key={item.path}>
                <div
                  onClick={() => hasChildren ? toggleMenu(item.path) : navigate(item.path)}
                  className={`flex items-center justify-between px-6 py-3 cursor-pointer hover:bg-slate-800 hover:text-white transition ${
                    isActive || isChildActive ? 'text-white' : ''
                  } ${isActive && !hasChildren ? 'bg-blue-600 hover:bg-blue-600' : ''}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={isChildActive ? 'text-blue-500' : ''}>{item.icon}</span>
                    <span className={isChildActive ? 'font-medium' : ''}>{item.name}</span>
                  </div>
                  {hasChildren && (
                    isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                  )}
                </div>
                
                {hasChildren && isExpanded && (
                  <div className="bg-slate-950 py-1">
                    {item.children!.map(child => (
                      <div
                        key={child.path}
                        onClick={() => navigate(child.path)}
                        className={`pl-14 pr-6 py-2.5 text-sm cursor-pointer hover:text-white transition ${
                          currentPath.startsWith(child.path) ? 'text-blue-400 font-medium' : 'text-slate-400'
                        }`}
                      >
                        {child.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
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
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><User size={16} /></div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

// --- 页面 1：工作台 Dashboard ---
const Dashboard = ({ navigate }: { navigate: (path: string) => void }) => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-4 rounded-lg flex items-start space-x-4">
        <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1"><MessageSquare size={20} /></div>
        <div>
          <h3 className="font-bold text-blue-900 mb-1">AI 智能日报</h3>
          <p className="text-sm text-blue-800">
            早上好！您今日有 <span className="font-bold text-red-600">2</span> 件高风险待办需要优先处理，其中包含一起 <span className="font-bold text-red-600">MUF 异常预警</span>。昨日系统共受理 12 件新申请，平均预审耗时缩短至 5 分钟。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '待审查件数', value: '8', color: 'text-blue-600' },
          { label: '本月已办结', value: '32', color: 'text-green-600' },
          { label: '库存预警企业', value: '1', color: 'text-red-600' },
          { label: '平均审查时长', value: '2.4天', color: 'text-purple-600' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
            <div className="text-gray-500 text-sm mb-2">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800">我的待办</h3>
            <button className="text-blue-600 text-sm hover:underline">查看全部</button>
          </div>
          <div className="p-0 flex-1">
            <ul className="divide-y">
              {MOCK_TODO_LIST.map(todo => (
                <li key={todo.id} className="p-4 hover:bg-gray-50 flex items-center justify-between group">
                  <div className="flex items-center space-x-3">
                    {todo.risk === 'high' ? <AlertTriangle size={18} className="text-red-500" /> : <FileText size={18} className="text-gray-400" />}
                    <div>
                      <span 
                        onClick={() => navigate(todo.path)} 
                        className="font-medium text-gray-800 group-hover:text-blue-600 transition cursor-pointer"
                      >
                        {todo.title}
                      </span>
                      <div className="text-xs text-gray-500 mt-1">状态: {todo.status}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${todo.risk === 'high' ? 'text-red-600' : 'text-gray-600'}`}>{todo.time}</div>
                    <button onClick={() => navigate(todo.path)} className="text-xs text-blue-600 mt-1 opacity-0 group-hover:opacity-100 transition">立即处理</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="p-4 border-b">
            <h3 className="font-bold text-gray-800">快捷入口</h3>
          </div>
          <div className="p-4 grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/app/inspection/inventory')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <ShieldCheck size={24} className="mx-auto text-blue-600 mb-2" />
              <span className="text-sm text-gray-700">库存监控</span>
            </button>
            <button onClick={() => navigate('/app/knowledge')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <BookOpen size={24} className="mx-auto text-purple-600 mb-2" />
              <span className="text-sm text-gray-700">知识问答</span>
            </button>
            <button onClick={() => navigate('/app/settings/users')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <User size={24} className="mx-auto text-green-600 mb-2" />
              <span className="text-sm text-gray-700">用户管理</span>
            </button>
            <button onClick={() => navigate('/app/settings/roles')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <Settings size={24} className="mx-auto text-orange-600 mb-2" />
              <span className="text-sm text-gray-700">权限配置</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 页面 2：库存管理列表 ---
const InventoryManagement = ({ navigate }: { navigate: (path: string) => void }) => {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">核材料库存管理 (MBA)</h2>
          <p className="text-sm text-gray-500 mt-1">实时监控各物料平衡区库存状态，AI 自动核算不明丢失量 (MUF)</p>
        </div>
        <button className="bg-white border text-gray-700 px-4 py-2 rounded hover:bg-gray-50">导出库存报表</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm mb-1">受控企业总数</div>
          <div className="text-2xl font-bold text-gray-800">42 <span className="text-sm font-normal text-gray-500">家</span></div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm mb-1">活跃物料平衡区 (MBA)</div>
          <div className="text-2xl font-bold text-blue-600">156 <span className="text-sm font-normal text-gray-500">个</span></div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-red-100 bg-red-50">
          <div className="text-red-600 text-sm mb-1 flex items-center"><AlertTriangle size={14} className="mr-1"/> 账物不符预警</div>
          <div className="text-2xl font-bold text-red-600">1 <span className="text-sm font-normal text-red-400">起</span></div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm mb-1">本月已完成盘存</div>
          <div className="text-2xl font-bold text-green-600">12 <span className="text-sm font-normal text-gray-500">次</span></div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col mt-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                <th className="p-4 font-medium">MBA 编号</th>
                <th className="p-4 font-medium">所属企业</th>
                <th className="p-4 font-medium">核材料类别</th>
                <th className="p-4 font-medium">账面结存量</th>
                <th className="p-4 font-medium">实物盘存量</th>
                <th className="p-4 font-medium">不明丢失量(MUF)</th>
                <th className="p-4 font-medium">AI 智能分析</th>
                <th className="p-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_INVENTORY_LIST.map((item, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm font-medium text-gray-800">{item.id}</td>
                  <td className="p-4 text-sm text-gray-900">{item.company}</td>
                  <td className="p-4 text-sm text-gray-600">{item.material}</td>
                  <td className="p-4 text-sm text-gray-600">{item.ledgerQty}</td>
                  <td className="p-4 text-sm text-gray-600 font-medium">{item.physicalQty}</td>
                  <td className="p-4 text-sm">
                    <span className={`font-bold ${
                      item.status === '危险' ? 'text-red-600' : item.status === '预警' ? 'text-orange-500' : 'text-green-600'
                    }`}>
                      {item.muf}
                    </span>
                  </td>
                  <td className="p-4 text-sm">
                    <div className="flex items-start space-x-1 max-w-xs">
                      <Bot size={16} className={`mt-0.5 shrink-0 ${
                        item.status === '危险' ? 'text-red-500' : item.status === '预警' ? 'text-orange-500' : 'text-green-500'
                      }`} />
                      <span className={`text-xs leading-tight ${
                        item.status === '危险' ? 'text-red-600 font-medium' : 'text-gray-600'
                      }`}>{item.aiWarning}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-center space-x-3">
                    <button onClick={() => navigate('/app/inspection/inventory/ledger')} className="text-blue-600 hover:underline font-medium text-xs">查看台账</button>
                    {item.status !== '正常' && (
                      <button onClick={() => navigate('/app/inspection/inventory/onsite')} className="text-red-600 hover:underline font-medium text-xs flex items-center inline-flex">
                        <Activity size={12} className="mr-1"/> 发起核查
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- 页面 3：台账明细 ---
const LedgerDetail = ({ navigate }: { navigate: (path: string) => void }) => {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate('/app/inspection/inventory')} className="p-2 bg-white border rounded-full hover:bg-gray-50 text-gray-600">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-800">台账明细 - 东方同位素医疗公司 (MBA-003)</h2>
          <p className="text-sm text-gray-500 mt-1">核材料类别: 钚-239 (Pu) | 当前账面结存: 0.485 kg</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center"><History size={18} className="mr-2 text-blue-600"/> 历史收发存记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                <th className="p-4 font-medium">发生时间</th>
                <th className="p-4 font-medium">业务类型</th>
                <th className="p-4 font-medium">变动数量</th>
                <th className="p-4 font-medium">变动后结存</th>
                <th className="p-4 font-medium">操作人</th>
                <th className="p-4 font-medium">备注说明</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_LEDGER_HISTORY.map((item, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-800">{item.date}</td>
                  <td className="p-4 text-sm text-gray-700">
                    <span className={`px-2 py-1 rounded text-xs ${
                      item.type.includes('入库') ? 'bg-green-100 text-green-700' : 
                      item.type.includes('出库') ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                    }`}>{item.type}</span>
                  </td>
                  <td className={`p-4 text-sm font-bold ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {item.change}
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-800">{item.balance}</td>
                  <td className="p-4 text-sm text-gray-600">{item.operator}</td>
                  <td className="p-4 text-sm text-gray-500">{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- 页面 4：现场核查工作台 ---
const InspectionOnsite = ({ navigate }: { navigate: (path: string) => void }) => {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate('/app/inspection/inventory')} className="p-2 bg-white border rounded-full hover:bg-gray-50 text-gray-600">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-800">现场核查任务执行</h2>
          <div className="text-sm text-gray-500 mt-1 flex items-center space-x-4">
            <span>核查对象: 东方同位素医疗公司 (MBA-003)</span>
            <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-medium">触发原因: MUF 超标异常</span>
          </div>
        </div>
      </div>

      <div className="flex space-x-6 flex-1 overflow-hidden">
        <div className="w-1/3 bg-white border rounded-lg shadow-sm flex flex-col">
          <div className="p-4 border-b bg-gray-50">
            <h3 className="font-bold text-gray-800">核查检查单 (Checklist)</h3>
          </div>
          <div className="flex-1 overflow-auto p-4 space-y-6">
            <div>
              <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center"><Activity size={16} className="mr-1"/> 账物核对 (针对亏空)</h4>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 p-2 bg-red-50 border border-red-100 rounded cursor-pointer">
                  <input type="checkbox" className="mt-1 w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-sm font-medium text-red-700">重新校准电子秤并复称</div>
                    <div className="text-xs text-red-500">重点任务：排查是否为测量误差导致 MUF</div>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input type="checkbox" className="mt-1 w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-sm font-medium text-gray-800">封条完整性检查</div>
                    <div className="text-xs text-gray-500">核对国家核安保中心下发的电子封条编号</div>
                  </div>
                </label>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center"><MapPin size={16} className="mr-1"/> 实物保护设施核查</h4>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input type="checkbox" defaultChecked className="mt-1 w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-sm font-medium text-gray-800">库房“双人双锁”制度落实情况</div>
                    <div className="text-xs text-gray-500">检查门禁记录与钥匙领用登记本</div>
                  </div>
                </label>
              </div>
            </div>
          </div>
          <div className="p-4 border-t bg-gray-50">
            <button className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700">提交核查报告并下发整改</button>
          </div>
        </div>

        <div className="w-2/3 bg-white border rounded-lg shadow-sm flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800">现场取证与 AI 辅助分析</h3>
            <button className="text-sm text-blue-600 flex items-center"><Plus size={14} className="mr-1"/> 上传照片/视频</button>
          </div>
          <div className="flex-1 p-6 bg-gray-50 flex flex-col space-y-4">
            <div className="bg-white p-4 rounded border border-red-200 shadow-sm flex space-x-4">
              <div className="w-32 h-24 bg-gray-200 rounded flex items-center justify-center text-gray-400 shrink-0">
                [称重记录单.jpg]
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="text-sm font-bold text-red-700">异常取证记录</h4>
                  <span className="text-xs text-red-600 flex items-center"><XCircle size={12} className="mr-1"/> 需整改</span>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  <p className="mb-2"><strong>检查员备注：</strong> 经现场重新校准电子秤并复称，实际重量为 0.485kg，与盘存量一致。确认为真实亏空，非测量误差。</p>
                  <div className="bg-red-50 p-2 rounded text-xs text-red-700 border border-red-100">
                    <strong>AI 定级建议：</strong> 确认发生核材料不明丢失，属于重大安全事件。建议立即冻结该企业许可证，下发《停产整顿通知书》，并上报国家核安保中心。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 页面 5：知识中心与 AI 助手 ---
const KnowledgeCenter = () => {
  const [inputValue, setInputValue] = useState('');
  const [chatLog, setChatLog] = useState(MOCK_CHAT_HISTORY);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setChatLog([...chatLog, { role: 'user', content: inputValue }]);
    setInputValue('');
    setTimeout(() => {
      setChatLog(prev => [...prev, { 
        role: 'ai', 
        content: '抱歉，这是一个演示版本，无法实时连接大模型。但在实际系统中，我会基于内部法规库为您提供准确解答。',
        source: '系统提示'
      }]);
    }, 1000);
  };

  return (
    <div className="h-full flex space-x-6">
      <div className="w-1/3 bg-white border rounded-lg shadow-sm flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-bold text-gray-800">法规与案例库</h3>
          <div className="mt-3 relative">
            <input type="text" placeholder="搜索法规/案例..." className="w-full border rounded-md pl-8 pr-3 py-1.5 text-sm outline-none bg-gray-50" />
            <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
          </div>
        </div>
        <div className="flex-1 overflow-auto p-2">
          <div className="space-y-1">
            <div className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded flex justify-between cursor-pointer">
              <span>核材料管制法规 (12)</span>
              <ChevronRight size={16} />
            </div>
            <div className="pl-6 space-y-1">
              <div className="px-3 py-2 text-sm text-blue-600 bg-blue-50 rounded cursor-pointer">《中华人民共和国核材料管制条例》</div>
              <div className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded cursor-pointer">《核材料管制条例实施细则》</div>
              <div className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded cursor-pointer">《核材料实物保护要求》</div>
            </div>
            <div className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded flex justify-between cursor-pointer mt-2">
              <span>典型审查案例 (45)</span>
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </div>

      <div className="w-2/3 bg-white border rounded-lg shadow-sm flex flex-col">
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-white flex items-center space-x-2">
          <div className="bg-blue-600 text-white p-1.5 rounded-lg"><Bot size={20} /></div>
          <div>
            <h3 className="font-bold text-gray-800">AI 合规助手</h3>
            <p className="text-xs text-gray-500">基于内部知识库提供精准解答</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-auto p-6 space-y-6 bg-gray-50">
          {chatLog.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] flex space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div>
                  <div className={`p-3 rounded-lg text-sm shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border text-gray-800'}`}>
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                  {msg.source && (
                    <div className="mt-1 flex items-center space-x-1 text-xs text-indigo-500">
                      <BookOpen size={12} />
                      <span>引用来源：{msg.source}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t bg-white">
          <div className="flex space-x-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="请输入您想咨询的问题..." 
              className="flex-1 border rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-1">
              <Send size={16} />
              <span>发送</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 页面 6：角色管理 ---
const RoleManagement = () => {
  const [activeRole, setActiveRole] = useState(MOCK_ROLES[2]);

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">角色管理</h2>
      </div>

      <div className="flex-1 flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="w-64 border-r border-gray-200 flex flex-col bg-gray-50/50">
          <div className="p-4 border-b border-gray-200">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md flex items-center justify-center space-x-2 font-medium transition">
              <Plus size={16} />
              <span>创建角色</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {MOCK_ROLES.map(role => (
              <div 
                key={role.id}
                onClick={() => setActiveRole(role)}
                className={`px-4 py-3 cursor-pointer transition flex justify-between items-start ${
                  activeRole.id === role.id 
                    ? 'bg-blue-50 border-r-4 border-blue-600' 
                    : 'hover:bg-gray-100 border-r-4 border-transparent'
                }`}
              >
                <div>
                  <div className={`text-sm font-bold ${activeRole.id === role.id ? 'text-blue-700' : 'text-gray-800'}`}>
                    {role.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 line-clamp-1">{role.desc}</div>
                </div>
                {role.isSystem && <Lock size={14} className="text-orange-300 shrink-0 mt-0.5" />}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{activeRole.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{activeRole.desc}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="text-gray-600 hover:text-blue-600 text-sm flex items-center space-x-1 px-3 py-2 rounded transition">
                <RefreshCw size={14} />
                <span>切换为{activeRole.name}</span>
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition flex items-center space-x-1">
                <Edit size={14} />
                <span>编辑权限配置</span>
              </button>
              <button className="bg-red-50 hover:bg-red-100 text-red-500 p-2 rounded-md transition">
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {PERMISSION_MATRIX.map((module, idx) => (
              <div key={idx}>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
                  <h4 className="font-bold text-gray-800">{module.module}</h4>
                </div>
                <div className="grid grid-cols-4 gap-4 pl-3">
                  {module.actions.map((action, aIdx) => {
                    const isChecked = activeRole.id === 'r3' && ['查看', '新增', '编辑'].includes(action);
                    return (
                      <label key={aIdx} className="flex items-center space-x-3 p-3 bg-gray-50/50 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                        <input 
                          type="checkbox" 
                          defaultChecked={isChecked || activeRole.id === 'r1'} 
                          disabled={activeRole.isSystem}
                          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
                        />
                        <span className="text-sm text-gray-700">{action}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 页面 7：用户管理 ---
const UserManagement = () => {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">系统用户管理</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 hover:bg-blue-700">
          <Plus size={16} />
          <span>新增用户</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex space-x-4 items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">角色:</span>
          <select className="border rounded p-1.5 text-sm outline-none">
            <option>全部角色</option>
            {MOCK_ROLES.map(r => <option key={r.id}>{r.name}</option>)}
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">状态:</span>
          <select className="border rounded p-1.5 text-sm outline-none">
            <option>全部</option>
            <option>正常</option>
            <option>停用</option>
          </select>
        </div>
        <div className="flex-1"></div>
        <div className="relative">
          <input type="text" placeholder="搜索姓名/账号" className="border rounded-md pl-8 pr-4 py-1.5 text-sm w-64 outline-none focus:border-blue-500" />
          <Search size={16} className="absolute left-2 top-2 text-gray-400" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                <th className="p-4 font-medium">用户编号</th>
                <th className="p-4 font-medium">姓名</th>
                <th className="p-4 font-medium">登录账号</th>
                <th className="p-4 font-medium">所属部门</th>
                <th className="p-4 font-medium">分配角色</th>
                <th className="p-4 font-medium">状态</th>
                <th className="p-4 font-medium">最后登录时间</th>
                <th className="p-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((user, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-500">{user.id}</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{user.name}</td>
                  <td className="p-4 text-sm text-gray-600">{user.account}</td>
                  <td className="p-4 text-sm text-gray-600">{user.dept}</td>
                  <td className="p-4 text-sm">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs border border-blue-100">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-sm">
                    <span className={`flex items-center space-x-1 ${user.status === '正常' ? 'text-green-600' : 'text-red-500'}`}>
                      <span className={`w-2 h-2 rounded-full ${user.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      <span>{user.status}</span>
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500">{user.lastLogin}</td>
                  <td className="p-4 text-sm text-center space-x-3">
                    <button className="text-blue-600 hover:underline font-medium text-xs">编辑</button>
                    <button className="text-gray-600 hover:underline font-medium text-xs">重置密码</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- 高保真占位组件 (根据截图定制) ---
const PlaceholderPage = ({ title, icon, features }: { title: string, icon: React.ReactNode, features: string[] }) => (
  <div className="h-full flex flex-col items-center justify-center bg-gray-50/50 p-6">
    {/* Icon Box */}
    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 mb-6 border border-gray-100">
      {icon}
    </div>
    
    {/* Title & Subtitle */}
    <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
    <p className="text-sm text-gray-500 mb-8">此模块的二级页面已构建完毕，等待填充具体业务组件。</p>

    {/* Features Card */}
    <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
      {/* Left Blue Border accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>

      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-6 font-medium">
          <Check size={16} className="mr-2" />
          <span>本页面包含功能模块</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center bg-gray-50/80 rounded-lg p-4 border border-gray-50">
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

// --- 主路由配置 ---
export default function App() {
  const [currentPath, setCurrentPath] = useState('/app/dashboard');

  const navigate = (path: string) => {
    setCurrentPath(path);
  };

  return (
    <AppLayout currentPath={currentPath} navigate={navigate}>
      {currentPath === '/app/dashboard' && <Dashboard navigate={navigate} />}
      
      {currentPath === '/app/license' && (
        <PlaceholderPage 
          title="许可证管理" 
          icon={<FileCheck size={32} />} 
          features={['许可证申请 (新增/变更/延续/注销)', 'AI 智能预审 (形式审查)', '专家实质审查 (法规比对)', '许可证发证与制证管理']} 
        />
      )}
      
      {/* 监督检查 */}
      {currentPath === '/app/inspection/plan' && (
        <PlaceholderPage 
          title="视察计划" 
          icon={<ShieldCheck size={32} />} 
          features={['年度/季度视察计划制定', '视察任务分配与下发', '视察路线与检查单配置', '历史计划归档与分析']} 
        />
      )}
      {currentPath === '/app/inspection/inventory' && <InventoryManagement navigate={navigate} />}
      {currentPath === '/app/inspection/inventory/ledger' && <LedgerDetail navigate={navigate} />}
      {currentPath === '/app/inspection/inventory/onsite' && <InspectionOnsite navigate={navigate} />}
      {currentPath === '/app/inspection/rectification' && (
        <PlaceholderPage 
          title="异常整改" 
          icon={<AlertTriangle size={32} />} 
          features={['整改通知书下发', '企业整改方案提交', '整改复查与现场验收', '逾期未整改智能预警']} 
        />
      )}
      
      {/* 知识中心 */}
      {currentPath === '/app/knowledge' && <KnowledgeCenter />}
      
      {/* 数据分析 */}
      {currentPath === '/app/analysis' && (
        <PlaceholderPage 
          title="数据分析" 
          icon={<BarChart2 size={32} />} 
          features={['许可证业务量统计 (日/月/年)', '核材料库存趋势与 MUF 分析', '企业安全风险动态评分模型', '全国核材料分布热力图']} 
        />
      )}
      
      {/* 系统设置 */}
      {currentPath === '/app/settings/users' && <UserManagement />}
      {currentPath === '/app/settings/roles' && <RoleManagement />}
    </AppLayout>
  );
}