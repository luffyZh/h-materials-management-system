import { useState } from 'react'
import { BookOpen, Bot, ChevronRight, Search, Send, User } from 'lucide-react'
import { MOCK_CHAT_HISTORY } from '../data/mock'

export function KnowledgeCenter() {
  const [inputValue, setInputValue] = useState('')
  const [chatLog, setChatLog] = useState(MOCK_CHAT_HISTORY)

  const handleSend = () => {
    const trimmedValue = inputValue.trim()

    if (!trimmedValue) {
      return
    }

    setChatLog((prev) => [...prev, { role: 'user', content: trimmedValue }])
    setInputValue('')

    window.setTimeout(() => {
      setChatLog((prev) => [
        ...prev,
        {
          role: 'ai',
          content: '抱歉，这是一个演示版本，无法实时连接大模型。但在实际系统中，我会基于内部法规库为您提供准确解答。',
          source: '系统提示',
        },
      ])
    }, 1000)
  }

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
          <div className="bg-blue-600 text-white p-1.5 rounded-lg">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800">AI 合规助手</h3>
            <p className="text-xs text-gray-500">基于内部知识库提供精准解答</p>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6 space-y-6 bg-gray-50">
          {chatLog.map((msg, idx) => (
            <div key={`${msg.role}-${idx}`} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] flex space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div>
                  <div className={`p-3 rounded-lg text-sm shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border text-gray-800'}`}>
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                  {msg.source ? (
                    <div className="mt-1 flex items-center space-x-1 text-xs text-indigo-500">
                      <BookOpen size={12} />
                      <span>引用来源：{msg.source}</span>
                    </div>
                  ) : null}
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
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSend()
                }
              }}
              placeholder="请输入您想咨询的问题..."
              className="flex-1 border rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button type="button" onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-1">
              <Send size={16} />
              <span>发送</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
