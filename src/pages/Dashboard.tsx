import { AlertTriangle, BookOpen, FileText, MessageSquare, Settings, ShieldCheck, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MOCK_TODO_LIST } from '../data/mock'

export function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-4 rounded-lg flex items-start space-x-4">
        <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1">
          <MessageSquare size={20} />
        </div>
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
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
            <div className="text-gray-500 text-sm mb-2">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800">我的待办</h3>
            <button type="button" className="text-blue-600 text-sm hover:underline">
              查看全部
            </button>
          </div>
          <div className="p-0 flex-1">
            <ul className="divide-y">
              {MOCK_TODO_LIST.map((todo) => (
                <li key={todo.id} className="p-4 hover:bg-gray-50 flex items-center justify-between group">
                  <div className="flex items-center space-x-3">
                    {todo.risk === 'high' ? <AlertTriangle size={18} className="text-red-500" /> : <FileText size={18} className="text-gray-400" />}
                    <div>
                      <button
                        type="button"
                        onClick={() => navigate(todo.path)}
                        className="font-medium text-gray-800 group-hover:text-blue-600 transition cursor-pointer"
                      >
                        {todo.title}
                      </button>
                      <div className="text-xs text-gray-500 mt-1">状态: {todo.status}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${todo.risk === 'high' ? 'text-red-600' : 'text-gray-600'}`}>{todo.time}</div>
                    <button type="button" onClick={() => navigate(todo.path)} className="text-xs text-blue-600 mt-1 opacity-0 group-hover:opacity-100 transition">
                      立即处理
                    </button>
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
            <button type="button" onClick={() => navigate('/app/inspection/inventory')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <ShieldCheck size={24} className="mx-auto text-blue-600 mb-2" />
              <span className="text-sm text-gray-700">库存监控</span>
            </button>
            <button type="button" onClick={() => navigate('/app/knowledge')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <BookOpen size={24} className="mx-auto text-purple-600 mb-2" />
              <span className="text-sm text-gray-700">知识问答</span>
            </button>
            <button type="button" onClick={() => navigate('/app/settings/users')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <User size={24} className="mx-auto text-green-600 mb-2" />
              <span className="text-sm text-gray-700">用户管理</span>
            </button>
            <button type="button" onClick={() => navigate('/app/settings/roles')} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition">
              <Settings size={24} className="mx-auto text-orange-600 mb-2" />
              <span className="text-sm text-gray-700">权限配置</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
