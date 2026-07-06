import { Bell, Search, User } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center bg-gray-100 px-3 py-1.5 rounded-md w-64">
        <Search size={16} className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="全局搜索..."
          className="bg-transparent border-none outline-none text-sm w-full"
        />
      </div>
      <div className="flex items-center space-x-4 text-gray-500">
        <button type="button" className="hover:text-blue-600 relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
          <User size={16} />
        </div>
      </div>
    </header>
  )
}
