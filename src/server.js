// src/server.js

const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors()); // Permite requisições de outras origens (seu frontend)
app.use(express.json()); // Permite que o Express leia JSON no corpo das requisições

// --- Rotas CRUD ---

// [GET] Listar todos os produtos (READ)
app.get('/api/produtos', async (req, res) => {
    try {
        const produtos = await prisma.produto.findMany();
        res.json(produtos);
    } catch (error) {
        console.error('Erro ao listar produtos:', error);
        res.status(500).send({ message: 'Erro interno do servidor.' });
    }
});

// [POST] Cadastrar um novo produto (CREATE)
app.post('/api/produtos', async (req, res) => {
    console.log('JSON Recebido:', req.body )
    try {
        const novoProduto = await prisma.produto.create({
            data: req.body,
        });
        res.status(201).json(novoProduto);
    } catch (error) {
        console.error('Erro ao cadastrar produto:', error);
        res.status(400).send({ message: 'Dados inválidos ou campos obrigatórios faltando.' });
    }
});

// [PUT] Editar um produto (UPDATE)
app.put('/api/produtos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const produtoAtualizado = await prisma.produto.update({
            where: { id: id },
            data: req.body,
        });
        res.json(produtoAtualizado);
    } catch (error) {
        // O Prisma lança um erro se o ID não for encontrado
        res.status(404).send({ message: 'Produto não encontrado ou erro de validação.' });
    }
});

// [DELETE] Excluir um produto (DELETE)
app.delete('/api/produtos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        await prisma.produto.delete({
            where: { id: id },
        });
        res.status(204).send(); // 204 No Content (sucesso sem resposta)
    } catch (error) {
        res.status(404).send({ message: 'Produto não encontrado.' });
    }
});


// Inicia o servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});