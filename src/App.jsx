import { Navigate, Route, Routes } from 'react-router-dom';
import ClienteFormPage from './pages/ClienteFormPage';
import ClienteListPage from './pages/ClienteListPage';
import ClienteViewPage from './pages/ClienteViewPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/clientes" replace />} />
      <Route path="/clientes" element={<ClienteListPage />} />
      <Route path="/clientes/create" element={<ClienteFormPage mode="create" />} />
      <Route path="/clientes/:id/edit" element={<ClienteFormPage mode="edit" />} />
      <Route path="/clientes/:id" element={<ClienteViewPage />} />
      <Route path="*" element={<Navigate to="/clientes" replace />} />
    </Routes>
  );
}

export default App;
