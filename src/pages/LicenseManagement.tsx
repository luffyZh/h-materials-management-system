import { CheckCircle, Search, XCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MOCK_LICENSE_LIST } from '../data/mock'

export function LicenseManagement() {
  const navigate = useNavigate()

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
          <select className="border rounded p-1.5 text-sm outline-none">
            <option>全部</option>
            <option>新增申请</option>
            <option>变更申请</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">办理状态:</span>
          <select className="border rounded p-1.5 text-sm outline-none">
            <option>待实质审查</option>
            <option>待形式审查</option>
            <option>全部</option>
          </select>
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
              {MOCK_LICENSE_LIST.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-500">{item.id}</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{item.company}</td>
                  <td className="p-4 text-sm text-gray-600">{item.type}</td>
                  <td className="p-4 text-sm text-gray-600">{item.material}</td>
                  <td className="p-4 text-sm text-gray-500">{item.date}</td>
                  <td className="p-4 text-sm">
                    {item.aiPreCheck === '通过' ? (
                      <span className="flex items-center text-green-600 text-xs bg-green-50 px-2 py-1 rounded w-max border border-green-100">
                        <CheckCircle size={12} className="mr-1" />
                        齐全
                      </span>
                    ) : (
                      <span className="flex items-center text-red-600 text-xs bg-red-50 px-2 py-1 rounded w-max border border-red-100">
                        <XCircle size={12} className="mr-1" />
                        缺漏
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-sm">
                    <span
                      className={`font-medium ${
                        item.status === '待实质审查' ? 'text-blue-600' : item.status === '待形式审查' ? 'text-orange-500' : 'text-gray-500'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-center">
                    <button
                      type="button"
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
  )
}
