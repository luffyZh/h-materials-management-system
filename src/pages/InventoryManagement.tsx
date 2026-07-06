import { Activity, AlertTriangle, Bot } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MOCK_INVENTORY_LIST } from '../data/mock'

export function InventoryManagement() {
  const navigate = useNavigate()

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">核材料库存管理 (MBA)</h2>
          <p className="text-sm text-gray-500 mt-1">实时监控各物料平衡区库存状态，AI 自动核算不明丢失量 (MUF)</p>
        </div>
        <button type="button" className="bg-white border text-gray-700 px-4 py-2 rounded hover:bg-gray-50">
          导出库存报表
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm mb-1">受控企业总数</div>
          <div className="text-2xl font-bold text-gray-800">
            42 <span className="text-sm font-normal text-gray-500">家</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm mb-1">活跃物料平衡区 (MBA)</div>
          <div className="text-2xl font-bold text-blue-600">
            156 <span className="text-sm font-normal text-gray-500">个</span>
          </div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg shadow-sm border border-red-100">
          <div className="text-red-600 text-sm mb-1 flex items-center">
            <AlertTriangle size={14} className="mr-1" />
            账物不符预警
          </div>
          <div className="text-2xl font-bold text-red-600">
            1 <span className="text-sm font-normal text-red-400">起</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm mb-1">本月已完成盘存</div>
          <div className="text-2xl font-bold text-green-600">
            12 <span className="text-sm font-normal text-gray-500">次</span>
          </div>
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
              {MOCK_INVENTORY_LIST.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm font-medium text-gray-800">{item.id}</td>
                  <td className="p-4 text-sm text-gray-900">{item.company}</td>
                  <td className="p-4 text-sm text-gray-600">{item.material}</td>
                  <td className="p-4 text-sm text-gray-600">{item.ledgerQty}</td>
                  <td className="p-4 text-sm text-gray-600 font-medium">{item.physicalQty}</td>
                  <td className="p-4 text-sm">
                    <span className={`font-bold ${item.status === '危险' ? 'text-red-600' : item.status === '预警' ? 'text-orange-500' : 'text-green-600'}`}>
                      {item.muf}
                    </span>
                  </td>
                  <td className="p-4 text-sm">
                    <div className="flex items-start space-x-1 max-w-xs">
                      <Bot
                        size={16}
                        className={`mt-0.5 shrink-0 ${item.status === '危险' ? 'text-red-500' : item.status === '预警' ? 'text-orange-500' : 'text-green-500'}`}
                      />
                      <span className={`text-xs leading-tight ${item.status === '危险' ? 'text-red-600 font-medium' : 'text-gray-600'}`}>{item.aiWarning}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-center space-x-3">
                    <button type="button" onClick={() => navigate('/app/inspection/inventory/ledger')} className="text-blue-600 hover:underline font-medium text-xs">
                      查看台账
                    </button>
                    {item.status !== '正常' ? (
                      <button type="button" onClick={() => navigate('/app/inspection/inventory/onsite')} className="text-red-600 hover:underline font-medium text-xs inline-flex items-center">
                        <Activity size={12} className="mr-1" />
                        发起核查
                      </button>
                    ) : null}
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
