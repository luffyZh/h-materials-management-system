import { useState } from 'react'
import { Activity, AlertCircle, ArrowLeft, Bot, CheckCircle, FileText, FileWarning } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const docs = [
  { id: 'doc1', name: '1. 核材料许可证申请表.pdf', status: 'ok' },
  { id: 'doc2', name: '2. 核材料实物保护计划.docx', status: 'warning' },
  { id: 'doc3', name: '3. 核材料账目与衡算计划.docx', status: 'ok' },
  { id: 'doc4', name: '4. 营业执照副本复印件.pdf', status: 'ok' },
] as const

export function LicenseDetail() {
  const navigate = useNavigate()
  const [activeDoc, setActiveDoc] = useState('doc2')

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <button type="button" onClick={() => navigate('/app/license')} className="p-2 bg-gray-50 border rounded-full hover:bg-gray-100 text-gray-600">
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
          <button type="button" className="px-4 py-2 border text-gray-700 rounded hover:bg-gray-50 text-sm font-medium">
            退回补充材料
          </button>
          <button type="button" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">
            审查通过并流转
          </button>
        </div>
      </div>

      <div className="flex-1 flex space-x-4 overflow-hidden">
        <div className="w-64 bg-white border border-gray-100 rounded-lg shadow-sm flex flex-col">
          <div className="p-3 border-b bg-gray-50">
            <h3 className="font-bold text-gray-700 text-sm flex items-center">
              <FileText size={16} className="mr-1" />
              申请材料清单
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {docs.map((doc) => (
              <button
                type="button"
                key={doc.id}
                onClick={() => setActiveDoc(doc.id)}
                className={`w-full p-2 text-sm rounded cursor-pointer flex items-start justify-between text-left ${
                  activeDoc === doc.id ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="truncate pr-2">{doc.name}</span>
                {doc.status === 'warning' ? (
                  <AlertCircle size={14} className="text-orange-500 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle size={14} className="text-green-500 shrink-0 mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-white border border-gray-100 rounded-lg shadow-sm flex flex-col">
          <div className="p-3 border-b flex justify-between items-center bg-gray-50">
            <span className="font-medium text-gray-700 text-sm">文档阅览区</span>
            <div className="flex space-x-2">
              <button type="button" className="text-xs border px-2 py-1 rounded bg-white hover:bg-gray-100">
                放大
              </button>
              <button type="button" className="text-xs border px-2 py-1 rounded bg-white hover:bg-gray-100">
                缩小
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-8 bg-gray-100 flex justify-center">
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
                  <span className="absolute -top-8 left-0 bg-gray-800 text-white text-xs p-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                    AI 提示：此处违反双人双锁规定
                  </span>
                </mark>
                所有进出记录将在系统中保留至少 5 年备查。
              </p>

              <h2 className="font-bold text-base mt-6 mb-2">三、 应急响应预案</h2>
              <p className="mb-4 indent-8">如遇火灾、地震或非法入侵报警，安保控制中心将立即启动一级响应，封闭所有出入口，并于 15 分钟内上报属地公安机关及核安保监管部门。</p>
            </div>
          </div>
        </div>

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

            <div className="bg-white border border-orange-200 rounded-lg p-3 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"></div>
              <div className="flex items-start space-x-2">
                <FileWarning size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-gray-800">制度合规性异常</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    文档中描述：“由库管员负责开锁并进行登记”。
                    <br />
                    <span className="text-red-600 font-medium">违反法规：</span>《核材料实物保护要求》第4.2条规定，核材料库房必须严格执行
                    <strong className="text-red-600">“双人双锁”</strong>
                    制度，严禁单人操作。
                  </p>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 flex justify-end space-x-2">
                <button type="button" className="text-xs text-gray-500 hover:text-gray-800">
                  忽略
                </button>
                <button type="button" className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200">
                  一键生成退回意见
                </button>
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
              defaultValue="实物保护计划中门禁制度不符合“双人双锁”要求，请修改后重新提交。"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  )
}
