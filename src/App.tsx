import { Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { DashboardPage } from './pages/DashboardPage';
import { QuoteDetailPage } from './pages/QuoteDetailPage';
import { QuoteFormPage } from './pages/QuoteFormPage';
import { QuoteListPage } from './pages/QuoteListPage';
import { RevenueDetailPage } from './pages/RevenueDetailPage';
import { RevenueFormPage } from './pages/RevenueFormPage';
import { RevenueListPage } from './pages/RevenueListPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<DashboardPage />} />
        <Route path="/quotes" element={<QuoteListPage />} />
        <Route path="/quotes/new" element={<QuoteFormPage mode="create" />} />
        <Route path="/quotes/:id" element={<QuoteDetailPage />} />
        <Route path="/quotes/:id/edit" element={<QuoteFormPage mode="edit" />} />
        <Route path="/revenue" element={<RevenueListPage />} />
        <Route path="/revenue/new" element={<RevenueFormPage mode="create" />} />
        <Route path="/revenue/:id" element={<RevenueDetailPage />} />
        <Route path="/revenue/:id/edit" element={<RevenueFormPage mode="edit" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
