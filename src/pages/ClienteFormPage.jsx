import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ClienteForm from '../components/ClienteForm';
import { atualizarCliente, criarCliente, obterCliente } from '../services/clientesApi';

function ClienteFormPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(mode === 'edit');
  const [cliente, setCliente] = useState(null);

  useEffect(() => {
    if (mode !== 'edit') return;
    obterCliente(id)
      .then((data) => setCliente(data))
      .catch((error) => {
        console.error(error);
        alert(error.message);
      })
      .finally(() => setLoading(false));
  }, [id, mode]);

  const handleSubmit = (payload) => {
    setLoading(true);
    const action = mode === 'edit' ? atualizarCliente(id, payload) : criarCliente(payload);
    action
      .then(() => navigate('/clientes'))
      .catch((error) => {
        console.error(error);
        alert(error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <main>
      <h1>{mode === 'edit' ? 'Editar Cliente' : 'Cadastrar Cliente'}</h1>
      {mode === 'edit' && loading ? (
        <p>Carregando...</p>
      ) : (
        <ClienteForm
          mode={mode}
          initialData={cliente}
          onSubmit={handleSubmit}
          onBack={() => navigate('/clientes')}
          loading={loading}
        />
      )}
    </main>
  );
}

export default ClienteFormPage;
