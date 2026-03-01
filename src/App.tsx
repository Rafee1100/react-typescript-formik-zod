import { Navigate, Route, Routes } from 'react-router';
import './App.css';
import productRoutes from './views/productManagement/routes';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/products" replace />} />
      {productRoutes.flatMap((group) =>
        group.views.map((view) => (
          <Route
            key={view.path}
            path={view.path}
            element={<view.component />}
          />
        ))
      )}
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  );
}

export default App;
