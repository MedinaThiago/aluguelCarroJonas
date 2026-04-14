import { useEffect, useMemo, useState } from 'react';

const blankForm = {
  nome: '',
  cpf: '',
  rg: '',
  endereco: '',
  profissao: '',
  fonte1: '',
  valor1: '',
  fonte2: '',
  valor2: '',
  fonte3: '',
  valor3: '',
};

function mapClienteToForm(cliente) {
  const rendimentos = cliente.rendimentos ?? [];
  return {
    nome: cliente.nome ?? '',
    cpf: cliente.cpf ?? '',
    rg: cliente.rg ?? '',
    endereco: cliente.endereco ?? '',
    profissao: cliente.profissao ?? '',
    fonte1: rendimentos[0]?.fonte ?? '',
    valor1: rendimentos[0]?.valor ?? '',
    fonte2: rendimentos[1]?.fonte ?? '',
    valor2: rendimentos[1]?.valor ?? '',
    fonte3: rendimentos[2]?.fonte ?? '',
    valor3: rendimentos[2]?.valor ?? '',
  };
}

function toPayload(formData) {
  return {
    nome: formData.nome,
    cpf: formData.cpf,
    rg: formData.rg,
    endereco: formData.endereco,
    profissao: formData.profissao,
    fonte1: formData.fonte1,
    valor1: formData.valor1 ? Number(formData.valor1) : null,
    fonte2: formData.fonte2,
    valor2: formData.valor2 ? Number(formData.valor2) : null,
    fonte3: formData.fonte3,
    valor3: formData.valor3 ? Number(formData.valor3) : null,
  };
}

function ClienteForm({ mode, initialData, onSubmit, onBack, loading }) {
  const initialState = useMemo(() => {
    if (initialData) return mapClienteToForm(initialData);
    return blankForm;
  }, [initialData]);

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    setFormData(initialState);
  }, [initialState]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(toPayload(formData));
  };

  return (
    <form id="form" onSubmit={handleSubmit}>
      <label>
        Nome:
        <input type="text" name="nome" value={formData.nome} onChange={handleChange} required />
      </label>
      <label>
        CPF:
        <input type="text" name="cpf" value={formData.cpf} onChange={handleChange} required />
      </label>
      <label>
        RG:
        <input type="text" name="rg" value={formData.rg} onChange={handleChange} required />
      </label>
      <label>
        Endereço:
        <input type="text" name="endereco" value={formData.endereco} onChange={handleChange} />
      </label>
      <label>
        Profissão:
        <input type="text" name="profissao" value={formData.profissao} onChange={handleChange} />
      </label>

      <h3>Rendimentos</h3>
      <label>
        Fonte 1:
        <input type="text" name="fonte1" value={formData.fonte1} onChange={handleChange} />
      </label>
      <label>
        Valor 1:
        <input
          type="number"
          step="0.01"
          name="valor1"
          value={formData.valor1}
          onChange={handleChange}
        />
      </label>
      <label>
        Fonte 2:
        <input type="text" name="fonte2" value={formData.fonte2} onChange={handleChange} />
      </label>
      <label>
        Valor 2:
        <input
          type="number"
          step="0.01"
          name="valor2"
          value={formData.valor2}
          onChange={handleChange}
        />
      </label>
      <label>
        Fonte 3:
        <input type="text" name="fonte3" value={formData.fonte3} onChange={handleChange} />
      </label>
      <label>
        Valor 3:
        <input
          type="number"
          step="0.01"
          name="valor3"
          value={formData.valor3}
          onChange={handleChange}
        />
      </label>

      <button type="submit" disabled={loading}>
        {mode === 'edit' ? 'Atualizar' : 'Salvar'}
      </button>
      <button type="button" className="secondary" onClick={onBack} disabled={loading}>
        Voltar
      </button>
    </form>
  );
}

export default ClienteForm;
