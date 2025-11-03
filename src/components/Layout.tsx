// src/components/Layout.tsx
import Link from "next/link";
import { ReactNode, useState, useEffect } from "react";
import { FaHome, FaTasks, FaUsers, FaBars } from "react-icons/fa";

export default function Layout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-white dark:bg-gray-800 shadow-md transition-all duration-300 z-50 ${
          sidebarOpen ? "w-64" : "w-0 md:w-16"
        } ${sidebarOpen ? "block" : "hidden md:block"}`}
      >
        {sidebarOpen && (
          <div className="p-4 text-xl font-bold">Admin Dashboard</div>
        )}
        <nav className="mt-14">
          <ul>
            <li>
              <Link
                href="/dashboard"
                className="flex items-center p-4 hover:bg-gray-200 dark:hover:bg-gray-700"
                onClick={handleLinkClick}
              >
                <FaHome className="mr-2" />
                {sidebarOpen && <span>Dashboard</span>}
              </Link>
            </li>
            <li>
              <Link
                href="/assign-task"
                className="flex items-center p-4 hover:bg-gray-200 dark:hover:bg-gray-700"
                onClick={handleLinkClick}
              >
                <FaTasks className="mr-2" />
                {sidebarOpen && <span>Assign Task</span>}
              </Link>
            </li>
            <li>
              <Link
                href="/users"
                className="flex items-center p-4 hover:bg-gray-200 dark:hover:bg-gray-700"
                onClick={handleLinkClick}
              >
                <FaUsers className="mr-2" />
                {sidebarOpen && <span>User Management</span>}
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-0 md:ml-16"
        }`}
      >
        {/* Top Navbar */}
        <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            <FaBars />
          </button>
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <div>Admin User</div>
        </header>
        <main className="p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
