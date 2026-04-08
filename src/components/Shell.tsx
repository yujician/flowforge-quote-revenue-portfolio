import {
  BarChart3,
  FileText,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  ReceiptText,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

const navigation = [
  { to: '/', label: 'ホーム', icon: Home, end: true },
  { to: '/quotes', label: '見積管理', icon: FileText, end: false },
  { to: '/revenue', label: '売上管理', icon: ReceiptText, end: false },
];

export function Shell() {
  const { resetDemoData } = usePortfolio();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <aside
          className={`${
            collapsed ? 'w-[72px]' : 'w-64'
          } flex shrink-0 flex-col bg-blue-800 text-white transition-all duration-300`}
        >
          <div className="flex items-center justify-between p-5">
            {!collapsed && (
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-blue-200">Portfolio</p>
                <h1 className="mt-1 text-xl font-bold">販売管理システム</h1>
              </div>
            )}
            <button
              onClick={() => setCollapsed((value) => !value)}
              className="rounded-lg p-2 text-blue-100 transition hover:bg-blue-700"
              aria-label="サイドバー切替"
            >
              {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
            </button>
          </div>

          <div className="px-3 pb-4">
            {!collapsed && (
              <div className="rounded-lg border border-blue-700 bg-blue-900/40 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-700 p-2">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">FlowForge Demo</p>
                    <p className="text-xs text-blue-200">見積管理 / 売上管理のみ公開用に再編集</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <nav className="mt-2 flex-1 space-y-1 px-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-white text-blue-800 shadow'
                        : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span className="ml-3">{item.label}</span>}
                </NavLink>
              );
            })}
          </nav>

          <div className="border-t border-blue-700 p-3">
            <button
              onClick={resetDemoData}
              className="flex w-full items-center rounded-lg px-4 py-3 text-sm font-medium text-blue-100 transition hover:bg-blue-700 hover:text-white"
            >
              <RotateCcw className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="ml-3">デモデータ初期化</span>}
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="border-b border-slate-200 bg-white px-6 py-4">
            <p className="text-sm font-medium text-slate-500">AI Vibe Coding Portfolio</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              見積管理と売上管理を匿名化して公開可能な構成に再編集
            </h2>
          </div>
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
