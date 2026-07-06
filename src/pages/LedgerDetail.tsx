import { ArrowLeft, History } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MOCK_LEDGER_HISTORY } from '../data/mock'

export function LedgerDetail() {
  const navigate = useNavigate()

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center space-x-4">
        <button type="button" onClick={() => navigate('/app/inspection/inventory')} className="p-2 bg-white border rounded-full hover:bg-gray-50 text-gray-600">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-800">台账明细 - 东方同位素医疗公司 (MBA-003)</h2>
          <p className="text-sm text-gray-500 mt-1">核材料类别: 钚-239 (Pu) | 当前账面结存: 0.485 kg</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center">
            <History size={18} className="mr-2 text-blue-600" />
            历史收发存记录
          </h3>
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
              {MOCK_LEDGER_HISTORY.map((item) => (
                <tr key={`${item.date}-${item.type}`} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-800">{item.date}</td>
                  <td className="p-4 text-sm text-gray-700">
                    <span className={`px-2 py-1 rounded text-xs ${item.type.includes('入库') ? 'bg-green-100 text-green-700' : item.type.includes('出库') ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className={`p-4 text-sm font-bold ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{item.change}</td>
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
  )
}
