// frontend/src/ProdutoCRUD.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';



// URL base da nossa API do Backend
const API_URL = 'http://localhost:3001/api/produtos';

function ProdutoCRUD() {
    const [produtos, setProdutos] = useState([]);
    const [form, setForm] = useState({ nome: '', descricao: '', preco: '' });
    const [editingId, setEditingId] = useState(null); // ID do produto que está sendo editado

  // Função que carrega a lista de produtos
    const fetchProdutos = async () => {
    try {
        const response = await axios.get(API_URL);
        setProdutos(response.data);
        } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        alert('Erro ao carregar a lista de produtos.');
    }
};

  // Executa o fetchProdutos na montagem do componente
    useEffect(() => {
    fetchProdutos();
    }, []);

  // Manipula as mudanças no formulário
    const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    };

  // 1. CADASTRAR/EDITAR (CREATE & UPDATE)
    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        if (editingId) {
        // Lógica para EDIÇÃO (PUT)
            await axios.put(`${API_URL}/${editingId}`, form);
            alert('Produto atualizado com sucesso!');
            setEditingId(null); // Limpa o estado de edição
        } else {
        // Lógica para CADASTRO (POST)
        await axios.post(API_URL, form);
        alert('Produto cadastrado com sucesso!');
        }
      setForm({ nome: '', descricao: '', preco: '' }); // Limpa o formulário
      fetchProdutos(); // Recarrega a lista
    } catch (error) {
        console.error('Erro ao salvar produto:', error);
        alert('Erro ao salvar produto. Verifique se o Backend está rodando.');
    }
};

  // Função para pré-preencher o formulário para edição
    const handleEdit = (produto) => {
    setEditingId(produto.id);
    setForm({
        nome: produto.nome,
        descricao: produto.descricao,
        preco: produto.preco,
    });
};

  // 3. EXCLUIR (DELETE)
    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir este produto?')) {
        try {
            await axios.delete(`${API_URL}/${id}`);
            alert('Produto excluído com sucesso!');
            fetchProdutos(); // Recarrega a lista
        } catch (error) {
            console.error('Erro ao excluir produto:', error);
            alert('Erro ao excluir produto.');
        }
    }
};

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h1>Gerenciamento de Produtos</h1>

        {/* Formulário de Cadastro/Edição */}
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
            <h2>{editingId ? 'Editar Produto' : 'Cadastrar Novo Produto'}</h2>
        
        <label>Nome:</label>
        <input type="text" name="nome" value={form.nome} onChange={handleChange} required style={{ width: '100%', padding: '8px', margin: '5px 0' }} />

        <label>Descrição:</label>
        <textarea name="descricao" value={form.descricao} onChange={handleChange} style={{ width: '100%', padding: '8px', margin: '5px 0' }} />

        <label>Preço:</label>
        <input type="number" name="preco" value={form.preco} onChange={handleChange} required min="0" step="0.01" style={{ width: '100%', padding: '8px', margin: '5px 0' }} />

        <button type="submit">{editingId ? 'Salvar Edição' : 'Cadastrar'}</button>
        {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm({ nome: '', descricao: '', preco: '' }); }} style={{ marginLeft: '10px' }}>
                Cancelar
            </button>
        )}
    </form>

      {/* 4. LISTAGEM (READ) */}
        <h2>Lista de Produtos</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
        <tr style={{ background: '#f0f0f0' }}>
            <th style={tableCellStyle}>ID</th>
            <th style={tableCellStyle}>Nome</th>
            <th style={tableCellStyle}>Preço</th>
            <th style={tableCellStyle}>Ações</th>
        </tr>
        </thead>
        <tbody>
        
        {produtos.map((produto) => (
                <tr key={produto.id}>
                <td style={tableCellStyle}>{produto.id}</td>
                <td style={tableCellStyle}>{produto.nome}</td>
                <td style={tableCellStyle}>R$ {parseFloat(produto.preco).toFixed(2)}</td>
                <td style={tableCellStyle}>
                    <button onClick={() => handleEdit(produto)} style={{ marginRight: '10px' }}>Editar</button>
                    <button onClick={() => handleDelete(produto.id)} style={{ background: 'red', color: 'white' }}>Excluir</button>
                </td>
            </tr>
        ))}
        </tbody>
    </table>
    </div>
    );
}

// Estilos simples para a tabela
const tableCellStyle = {
    border: '1px solid #ddd',
    padding: '8px',
    textAlign: 'left'
};

export default ProdutoCRUD;