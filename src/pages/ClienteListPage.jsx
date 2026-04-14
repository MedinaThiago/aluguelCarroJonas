import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { listarClientes, removerCliente } from '../services/clientesApi';

function ClienteListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [clientes, setClientes] = useState([]);
  const [busca, setBusca] = useState(searchParams.get('busca') ?? '');
  const [loading, setLoading] = useState(true);

  const carregar = (termo) => {
    setLoading(true);
    listarClientes(termo)
      .then((data) => setClientes(Array.isArray(data) ? data : []))
      .catch((error) => {
        console.error(error);
        alert(error.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    carregar(busca);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePesquisar = (event) => {
    event.preventDefault();
    if (busca) setSearchParams({ busca });
    else setSearchParams({});
    carregar(busca);
  };

  const handleExcluir = (id) => {
    if (!window.confirm('Remover cliente?')) return;
    removerCliente(id)
      .then(() => carregar(busca))
      .catch((error) => {
        console.error(error);
        alert(error.message);
      });
  };

  return (
    <main>
      <h1>Cadastro de Clientes</h1>
      <form onSubmit={handlePesquisar}>
        <label>Buscar por nome:</label>
        <input type="text" name="busca" value={busca} onChange={(e) => setBusca(e.target.value)} />
        <button type="submit">Pesquisar</button>
        <button type="button" className="action" onClick={() => navigate('/clientes/create')}>
          Novo cliente
        </button>
      </form>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>RG</th>
              <th>Profissão</th>
              <th>Endereço</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td>{cliente.cpf}</td>
                <td>{cliente.rg}</td>
                <td>{cliente.profissao}</td>
                <td>{cliente.endereco}</td>
                <td>
                  <button className="action" onClick={() => navigate(`/clientes/${cliente.id}`)}>
                    Ver
                  </button>
                  <button className="action" onClick={() => navigate(`/clientes/${cliente.id}/edit`)}>
                    Editar
                  </button>
                  <button className="action delete" onClick={() => handleExcluir(cliente.id)}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {clientes.length === 0 && (
              <tr>
                <td colSpan={6}>Nenhum cliente encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default ClienteListPage;
