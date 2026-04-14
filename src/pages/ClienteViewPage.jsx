import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { obterCliente } from '../services/clientesApi';

function ClienteViewPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    obterCliente(id)
      .then((data) => setCliente(data))
      .catch((error) => {
        console.error(error);
        alert(error.message);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main>
        <h1>Cliente</h1>
        <p>Carregando...</p>
      </main>
    );
  }

  if (!cliente) {
    return (
      <main>
        <h1>Cliente</h1>
        <p>Cliente não encontrado.</p>
        <button onClick={() => navigate('/clientes')}>Voltar</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Cliente</h1>
      <dl>
        <dt>Nome</dt>
        <dd>{cliente.nome}</dd>
        <dt>CPF</dt>
        <dd>{cliente.cpf}</dd>
        <dt>RG</dt>
        <dd>{cliente.rg}</dd>
        <dt>Endereço</dt>
        <dd>{cliente.endereco}</dd>
        <dt>Profissão</dt>
        <dd>{cliente.profissao}</dd>
      </dl>

      <h3>Rendimentos</h3>
      {!cliente.rendimentos || cliente.rendimentos.length === 0 ? (
        <p>Nenhum rendimento cadastrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Fonte</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {cliente.rendimentos.map((rendimento, index) => (
              <tr key={`${rendimento.fonte}-${index}`}>
                <td>{rendimento.fonte}</td>
                <td>{rendimento.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button onClick={() => navigate('/clientes')}>Voltar</button>
    </main>
  );
}

export default ClienteViewPage;
