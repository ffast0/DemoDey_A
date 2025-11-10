import React from 'react'
import { MultiLevelSidebar } from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div
      className="
        flex
        min-h-screen
        bg-gray-50 dark:bg-gray-900
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
      "
    >
      {/* Сайдбар */}
      <div className="flex-shrink-0">
        <MultiLevelSidebar />
      </div>

      {/* Основная область контента */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
