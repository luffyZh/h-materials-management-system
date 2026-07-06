import type { ReactNode } from 'react'
import { Check } from 'lucide-react'

type PlaceholderPageProps = {
  title: string
  icon: ReactNode
  features: string[]
}

export function PlaceholderPage({ title, icon, features }: PlaceholderPageProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gray-50/50 p-6">
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 mb-6 border border-gray-100">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-sm text-gray-500 mb-8">此模块的二级页面已构建完毕，等待填充具体业务组件。</p>

      <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
        <div className="p-6">
          <div className="flex items-center text-sm text-gray-500 mb-6 font-medium">
            <Check size={16} className="mr-2" />
            <span>本页面包含功能模块</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center bg-gray-50/80 rounded-lg p-4 border border-gray-50">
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
  )
}
