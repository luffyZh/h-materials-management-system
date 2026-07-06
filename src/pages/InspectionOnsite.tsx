import { Activity, ArrowLeft, MapPin, Plus, XCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function InspectionOnsite() {
  const navigate = useNavigate()

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center space-x-4">
        <button type="button" onClick={() => navigate('/app/inspection/inventory')} className="p-2 bg-white border rounded-full hover:bg-gray-50 text-gray-600">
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
              <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center">
                <Activity size={16} className="mr-1" />
                账物核对 (针对亏空)
              </h4>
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
              <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center">
                <MapPin size={16} className="mr-1" />
                实物保护设施核查
              </h4>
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
            <button type="button" className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700">
              提交核查报告并下发整改
            </button>
          </div>
        </div>

        <div className="w-2/3 bg-white border rounded-lg shadow-sm flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800">现场取证与 AI 辅助分析</h3>
            <button type="button" className="text-sm text-blue-600 flex items-center">
              <Plus size={14} className="mr-1" />
              上传照片/视频
            </button>
          </div>
          <div className="flex-1 p-6 bg-gray-50 flex flex-col space-y-4">
            <div className="bg-white p-4 rounded border border-red-200 shadow-sm flex space-x-4">
              <div className="w-32 h-24 bg-gray-200 rounded flex items-center justify-center text-gray-400 shrink-0">[称重记录单.jpg]</div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="text-sm font-bold text-red-700">异常取证记录</h4>
                  <span className="text-xs text-red-600 flex items-center">
                    <XCircle size={12} className="mr-1" />
                    需整改
                  </span>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  <p className="mb-2">
                    <strong>检查员备注：</strong>
                    经现场重新校准电子秤并复称，实际重量为 0.485kg，与盘存量一致。确认为真实亏空，非测量误差。
                  </p>
                  <div className="bg-red-50 p-2 rounded text-xs text-red-700 border border-red-100">
                    <strong>AI 定级建议：</strong>
                    确认发生核材料不明丢失，属于重大安全事件。建议立即冻结该企业许可证，下发《停产整顿通知书》，并上报国家核安保中心。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
