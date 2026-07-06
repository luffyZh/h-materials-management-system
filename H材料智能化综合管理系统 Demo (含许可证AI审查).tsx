import React, { useState } from 'react';
import { Home, LayoutDashboard, FileText, ShieldCheck, BookOpen, BarChart2, Settings, Bell, Search, User, ChevronRight, ChevronDown, FileCheck, AlertTriangle, MessageSquare, Filter, Plus, Bot, MapPin, Activity, CheckCircle, XCircle, ArrowLeft, History, Send, Trash2, Lock, RefreshCw, Edit, Check, AlertCircle, FileSignature, FileWarning } from 'lucide-react';

// --- 模拟数据 (原有数据保留) ---
const MOCK_TODO_LIST = [
  { id: 1, title: '核材料许可证新增申请 (企业A)', status: '待实质审查', risk: 'high', time: '剩余 2 天', path: '/app/license/detail' },
  { id: 2, title: '东方同位素医疗公司 MUF 异常核查', status: '待现场核查', risk: 'high', time: '剩余 1 天', path: '/app/inspection/inventory/onsite' },
  { id: 3, title: '2026年第三季度视察计划', status: '待核准', risk: 'medium', time: '剩余 3 天', path: '/app/inspection/plan' },
];

const MOCK_INVENTORY_LIST = [
  { id: 'MBA-001', company: '中核第一发电厂', material: '高浓缩铀 (HEU)', ledgerQty: '15.025 kg', physicalQty: '15.025 kg', muf: '0.000 kg', status: '正常', aiWarning: '无异常' },
  { id: 'MBA-002', company: '北方核燃料组件厂', material: '低浓缩铀 (LEU)', ledgerQty: '1250.50 kg', physicalQty: '1250.42 kg', muf: '0.08 kg', status: '预警', aiWarning: 'MUF 偏离历史均值，建议复查称重记录' },
  { id: 'MBA-003', company: '东方同位素医疗公司', material: '钚-239 (Pu)', ledgerQty: '0.500 kg', physicalQty: '0.485 kg', muf: '0.015 kg', status: '危险', aiWarning: 'MUF 超过 3σ 阈值！存在流失风险！' },
];

const MOCK_LEDGER_HISTORY = [
  { date: '2026-07-01 10:00', type: '实物盘存 (PIT)', change: '-0.015 kg', balance: '0.485 kg', operator: '张巡查', note: '盘点发现亏空，触发MUF预警' },
  { date: '2026-06-15 14:30', type: '材料领用 (出库)', change: '-0.100 kg', balance: '0.500 kg', operator: '李研究员', note: '用于同位素靶件制备实验' },
  { date: '2026-05-20 09:15', type: '材料入库 (接收)', change: '+0.200 kg', balance: '0.600 kg', operator: '王库管', note: '接收自北方核燃料厂调拨' },
];

const MOCK_CHAT_HISTORY = [
  { role: 'user', content: '某企业申请变更核材料用途，需要审查哪些关键材料？' },
  { role: 'ai', content: '根据《中华人民共和国核材料管制条例实施细则》及相关规定，变更核材料用途的审查关键材料包括：\n\n1. **变更申请报告**：需详细说明变更的具体用途及合理性。\n2. **修订后的核材料账目与衡算管理实施计划**。\n3. **修订后的核材料实物保护与保密实施计划**。\n4. **环境影响评价报告（如涉及）**。\n\n**AI 提示**：重点关注新用途是否符合国家核能发展规划，以及实物保护等级是否需要随之提升。', source: '《核材料管制条例实施细则》第三章 第十五条' }
];

const MOCK_ROLES = [
  { id: 'r1', name: '超级管理员', desc: '拥有系统所有功能的操作权限', isSystem: true },
  { id: 'r2', name: '开发者', desc: '系统维护与开发人员', isSystem: true },
  { id: 'r3', name: '中心管理员', desc: '负责管理中心事务与人员', isSystem: false },
];

const PERMISSION_MATRIX = [
  { module: '许可证管理', actions: ['查看', '新增', '编辑', '删除', '导入', '导出', '审批核准'] },
  { module: '监督检查', actions: ['查看', '新增', '编辑', '删除', '下发整改', '执行核查'] },
];

// --- 新增模拟数据：许可证申请列表 ---
const MOCK_LICENSE_LIST = [
  { id: 'APP-2026-089', company: '东方同位素医疗公司', type: '新增申请', material: '钚-239', date: '2026-07-05', status: '待实质审查', aiPreCheck: '通过', aiRisk: '中' },
  { id: 'APP-2026-088', company: '北方核燃料组件厂', type: '变更申请', material: '低浓缩铀', date: '2026-07-04', status: '待形式审查', aiPreCheck: '材料缺失', aiRisk: '低' },
  { id: 'APP-2026-085', company: '南方核技术研究所', type: '延续申请', material: '天然铀', date: '2026-07-01', status: '已发证', aiPreCheck: '通过', aiRisk: '低' },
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
        <header className="bg-white h-16 border-b flex items-center justify-between px-6 shrink-0">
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

// --- 页面：许可证管理列表 ---
const LicenseManagement = ({ navigate }: { navigate: (path: string) => void }) => {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">许可证业务办理</h2>
          <p className="text-sm text-gray-500 mt-1">处理企业的核材料许可证新增、变更、延续、注销申请</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex space-x-4 items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">业务类型:</span>
          <select className="border rounded p-1.5 text-sm outline-none"><option>全部</option><option>新增申请</option><option>变更申请</option></select>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">办理状态:</span>
          <select className="border rounded p-1.5 text-sm outline-none"><option>待实质审查</option><option>待形式审查</option><option>全部</option></select>
        </div>
        <div className="flex-1"></div>
        <div className="relative">
          <input type="text" placeholder="搜索企业名称/流水号" className="border rounded-md pl-8 pr-4 py-1.5 text-sm w-64 outline-none" />
          <Search size={16} className="absolute left-2 top-2 text-gray-400" />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                <th className="p-4 font-medium">业务流水号</th>
                <th className="p-4 font-medium">申请企业</th>
                <th className="p-4 font-medium">业务类型</th>
                <th className="p-4 font-medium">涉及材料</th>
                <th className="p-4 font-medium">提交时间</th>
                <th className="p-4 font-medium">AI 形式预审</th>
                <th className="p-4 font-medium">当前状态</th>
                <th className="p-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_LICENSE_LIST.map((item, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-500">{item.id}</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{item.company}</td>
                  <td className="p-4 text-sm text-gray-600">{item.type}</td>
                  <td className="p-4 text-sm text-gray-600">{item.material}</td>
                  <td className="p-4 text-sm text-gray-500">{item.date}</td>
                  <td className="p-4 text-sm">
                    {item.aiPreCheck === '通过' ? (
                      <span className="flex items-center text-green-600 text-xs bg-green-50 px-2 py-1 rounded w-max border border-green-100"><CheckCircle size={12} className="mr-1"/> 齐全</span>
                    ) : (
                      <span className="flex items-center text-red-600 text-xs bg-red-50 px-2 py-1 rounded w-max border border-red-100"><XCircle size={12} className="mr-1"/> 缺漏</span>
                    )}
                  </td>
                  <td className="p-4 text-sm">
                    <span className={`font-medium ${item.status === '待实质审查' ? 'text-blue-600' : item.status === '待形式审查' ? 'text-orange-500' : 'text-gray-500'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-center">
                    <button 
                      onClick={() => navigate('/app/license/detail')} 
                      className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded transition font-medium text-xs"
                    >
                      {item.status.includes('待') ? '办理审查' : '查看详情'}
                    </button>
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

// --- 页面：许可证审查详情与 AI 助手 ---
const LicenseDetail = ({ navigate }: { navigate: (path: string) => void }) => {
  const [activeDoc, setActiveDoc] = useState('doc2');

  const docs = [
    { id: 'doc1', name: '1. 核材料许可证申请表.pdf', status: 'ok' },
    { id: 'doc2', name: '2. 核材料实物保护计划.docx', status: 'warning' },
    { id: 'doc3', name: '3. 核材料账目与衡算计划.docx', status: 'ok' },
    { id: 'doc4', name: '4. 营业执照副本复印件.pdf', status: 'ok' },
  ];

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* 头部信息 */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate('/app/license')} className="p-2 bg-gray-50 border rounded-full hover:bg-gray-100 text-gray-600">
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-lg font-bold text-gray-800">东方同位素医疗公司 - 新增申请</h2>
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium border border-blue-200">待实质审查</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">流水号: APP-2026-089 | 提交时间: 2026-07-05 10:30:00</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border text-gray-700 rounded hover:bg-gray-50 text-sm font-medium">退回补充材料</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">审查通过并流转</button>
        </div>
      </div>

      {/* 三栏式核心工作区 */}
      <div className="flex-1 flex space-x-4 overflow-hidden">
        
        {/* 左栏：文档目录树 */}
        <div className="w-64 bg-white border border-gray-100 rounded-lg shadow-sm flex flex-col">
          <div className="p-3 border-b bg-gray-50">
            <h3 className="font-bold text-gray-700 text-sm flex items-center"><FileText size={16} className="mr-1"/> 申请材料清单</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {docs.map(doc => (
              <div 
                key={doc.id}
                onClick={() => setActiveDoc(doc.id)}
                className={`p-2 text-sm rounded cursor-pointer flex items-start justify-between ${activeDoc === doc.id ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <span className="truncate pr-2">{doc.name}</span>
                {doc.status === 'warning' && <AlertCircle size={14} className="text-orange-500 shrink-0 mt-0.5" />}
                {doc.status === 'ok' && <CheckCircle size={14} className="text-green-500 shrink-0 mt-0.5" />}
              </div>
            ))}
          </div>
        </div>

        {/* 中栏：文档阅览区 (模拟) */}
        <div className="flex-1 bg-white border border-gray-100 rounded-lg shadow-sm flex flex-col">
          <div className="p-3 border-b flex justify-between items-center bg-gray-50">
            <span className="font-medium text-gray-700 text-sm">文档阅览区</span>
            <div className="flex space-x-2">
              <button className="text-xs border px-2 py-1 rounded bg-white hover:bg-gray-100">放大</button>
              <button className="text-xs border px-2 py-1 rounded bg-white hover:bg-gray-100">缩小</button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-8 bg-gray-100 flex justify-center">
            {/* 模拟一张 A4 纸 */}
            <div className="bg-white w-full max-w-2xl shadow-md p-10 text-sm text-gray-800 leading-relaxed font-serif">
              <h1 className="text-center text-xl font-bold mb-6">核材料实物保护计划</h1>
              <p className="mb-4 indent-8">为确保本公司所涉核材料（钚-239）的安全，防范盗窃、破坏及非法转移等事件发生，特制定本实物保护计划。</p>
              
              <h2 className="font-bold text-base mt-6 mb-2">一、 物理防范设施</h2>
              <p className="mb-4 indent-8">本公司核材料储存库位于地下二层，墙体采用50cm厚钢筋混凝土浇筑。库房外围设有红外对射报警系统及 24 小时无死角 CCTV 监控。</p>

              <h2 className="font-bold text-base mt-6 mb-2">二、 人员管理与门禁制度</h2>
              <p className="mb-4 indent-8">
                库房大门采用指纹与密码双重认证。
                <mark className="bg-orange-200 px-1 rounded cursor-pointer group relative">
                  日常存取核材料时，由库管员负责开锁并进行登记。
                  <span className="absolute -top-8 left-0 bg-gray-800 text-white text-xs p-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">AI 提示：此处违反双人双锁规定</span>
                </mark>
                所有进出记录将在系统中保留至少 5 年备查。
              </p>

              <h2 className="font-bold text-base mt-6 mb-2">三、 应急响应预案</h2>
              <p className="mb-4 indent-8">如遇火灾、地震或非法入侵报警，安保控制中心将立即启动一级响应，封闭所有出入口，并于 15 分钟内上报属地公安机关及核安保监管部门。</p>
            </div>
          </div>
        </div>

        {/* 右栏：AI 审查助手 */}
        <div className="w-80 bg-white border border-blue-100 rounded-lg shadow-sm flex flex-col">
          <div className="p-3 border-b bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between rounded-t-lg">
            <div className="flex items-center space-x-2">
              <Bot size={18} />
              <span className="font-bold text-sm">AI 审查助手</span>
            </div>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded">已扫描</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-blue-50/30">
            <div className="text-xs text-gray-500 mb-2 flex items-center">
              <Activity size={12} className="mr-1 text-blue-500" />
              正在针对《核材料实物保护要求》进行比对...
            </div>

            {/* AI 审查意见卡片 */}
            <div className="bg-white border border-orange-200 rounded-lg p-3 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"></div>
              <div className="flex items-start space-x-2">
                <FileWarning size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-gray-800">制度合规性异常</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    文档中描述：“由库管员负责开锁并进行登记”。<br/>
                    <span className="text-red-600 font-medium">违反法规：</span>《核材料实物保护要求》第4.2条规定，核材料库房必须严格执行<strong className="text-red-600">“双人双锁”</strong>制度，严禁单人操作。
                  </p>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 flex justify-end space-x-2">
                <button className="text-xs text-gray-500 hover:text-gray-800">忽略</button>
                <button className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200">一键生成退回意见</button>
              </div>
            </div>

            <div className="bg-white border border-green-200 rounded-lg p-3 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
              <div className="flex items-start space-x-2">
                <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-gray-800">物理防范设施</h4>
                  <p className="text-xs text-gray-600 mt-1">墙体厚度及监控配置符合 I 级实物保护标准。</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 border-t bg-gray-50">
            <textarea 
              className="w-full text-sm border rounded p-2 outline-none focus:border-blue-500 resize-none h-20"
              placeholder="在此处补充人工审查意见..."
              defaultValue={"实物保护计划中门禁制度不符合“双人双锁”要求，请修改后重新提交。"}
            ></textarea>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- 其他页面 (保留之前实现) ---
const Dashboard = ({ navigate }: { navigate: (path: string) => void }) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-4 rounded-lg flex items-start space-x-4">
      <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1"><MessageSquare size={20} /></div>
      <div>
        <h3 className="font-bold text-blue-900 mb-1">AI 智能日报</h3>
        <p className="text-sm text-blue-800">早上好！您今日有 <span className="font-bold text-red-600">2</span> 件高风险待办需要优先处理。</p>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col">
        <div className="p-4 border-b flex justify-between items-center"><h3 className="font-bold text-gray-800">我的待办</h3></div>
        <div className="p-0 flex-1">
          <ul className="divide-y">
            {MOCK_TODO_LIST.map(todo => (
              <li key={todo.id} className="p-4 hover:bg-gray-50 flex items-center justify-between group">
                <div className="flex items-center space-x-3">
                  {todo.risk === 'high' ? <AlertTriangle size={18} className="text-red-500" /> : <FileText size={18} className="text-gray-400" />}
                  <div>
                    <span onClick={() => navigate(todo.path)} className="font-medium text-gray-800 group-hover:text-blue-600 transition cursor-pointer">{todo.title}</span>
                    <div className="text-xs text-gray-500 mt-1">状态: {todo.status}</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const PlaceholderPage = ({ title, icon, features }: { title: string, icon: React.ReactNode, features: string[] }) => (
  <div className="h-full flex flex-col items-center justify-center bg-gray-50/50 p-6">
    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 mb-6 border border-gray-100">{icon}</div>
    <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
    <p className="text-sm text-gray-500 mb-8">此模块的二级页面已构建完毕，等待填充具体业务组件。</p>
    <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-6 font-medium"><Check size={16} className="mr-2" /><span>本页面包含功能模块</span></div>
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
  const [currentPath, setCurrentPath] = useState('/app/license'); // 默认展示许可证列表

  const navigate = (path: string) => {
    setCurrentPath(path);
  };

  return (
    <AppLayout currentPath={currentPath} navigate={navigate}>
      {currentPath === '/app/dashboard' && <Dashboard navigate={navigate} />}
      
      {/* 许可证管理 */}
      {currentPath === '/app/license' && <LicenseManagement navigate={navigate} />}
      {currentPath === '/app/license/detail' && <LicenseDetail navigate={navigate} />}
      
      {/* 其他模块占位 */}
      {currentPath === '/app/inspection/plan' && <PlaceholderPage title="视察计划" icon={<ShieldCheck size={32}/>} features={['年度/季度视察计划制定', '视察任务分配与下发']} />}
      {currentPath === '/app/inspection/inventory' && <PlaceholderPage title="库存管理" icon={<Activity size={32}/>} features={['查看库存数据', '发起现场核查']} />}
      {currentPath === '/app/inspection/inventory/onsite' && <PlaceholderPage title="现场核查" icon={<MapPin size={32}/>} features={['执行现场核查', '提交核查报告']} />}
      {currentPath === '/app/knowledge' && <PlaceholderPage title="知识中心" icon={<BookOpen size={32}/>} features={['法规查询', 'AI 问答']} />}
      {currentPath === '/app/settings/roles' && <PlaceholderPage title="角色管理" icon={<Settings size={32}/>} features={['角色权限配置']} />}
      {currentPath === '/app/settings/users' && <PlaceholderPage title="用户管理" icon={<User size={32}/>} features={['用户列表', '状态管理']} />}
    </AppLayout>
  );
}