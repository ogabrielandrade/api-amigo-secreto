const express = require('express');
const app = express();

app.use(express.json());

// Armazenamento em memória
let participantes = [];
let sorteioResultado = {};

// Rota raiz
app.get('/', (req, res) => {
    res.json({ 
        mensagem: 'API de Amigo Secreto funcionando!',
        endpoints: {
            'POST /participantes': 'Adicionar participante',
            'GET /participantes': 'Listar participantes',
            'DELETE /participantes/:nome': 'Remover participante',
            'POST /sortear': 'Realizar sorteio',
            'GET /resultado/:nome': 'Ver resultado do sorteio',
            'POST /resetar': 'Resetar sistema'
        }
    });
});

// Adicionar participante
app.post('/participantes', (req, res) => {
    const { nome } = req.body;
    
    if (!nome) {
        return res.status(400).json({ erro: 'Nome é obrigatório' });
    }
    
    if (participantes.includes(nome)) {
        return res.status(400).json({ erro: 'Participante já existe' });
    }
    
    participantes.push(nome);
    res.status(201).json({ mensagem: `${nome} adicionado com sucesso`, participantes });
});

// Listar participantes
app.get('/participantes', (req, res) => {
    res.json({ participantes, total: participantes.length });
});

// Remover participante
app.delete('/participantes/:nome', (req, res) => {
    const { nome } = req.params;
    
    if (!participantes.includes(nome)) {
        return res.status(404).json({ erro: 'Participante não encontrado' });
    }
    
    participantes = participantes.filter(p => p !== nome);
    res.json({ mensagem: `${nome} removido com sucesso`, participantes });
});

// Realizar sorteio
app.post('/sortear', (req, res) => {
    if (participantes.length < 3) {
        return res.status(400).json({ erro: 'É necessário pelo menos 3 participantes' });
    }
    
    const tiradores = [...participantes];
    let sorteados = [...participantes];
    
    // Tenta realizar sorteio válido (ninguém tira a si mesmo)
    let tentativas = 0;
    let valido = false;
    
    while (!valido && tentativas < 100) {
        sorteados = [...participantes].sort(() => Math.random() - 0.5);
        valido = true;
        
        for (let i = 0; i < tiradores.length; i++) {
            if (tiradores[i] === sorteados[i]) {
                valido = false;
                break;
            }
        }
        tentativas++;
    }
    
    if (!valido) {
        return res.status(500).json({ erro: 'Não foi possível realizar o sorteio. Tente novamente.' });
    }
    
    sorteioResultado = {};
    for (let i = 0; i < tiradores.length; i++) {
        sorteioResultado[tiradores[i]] = sorteados[i];
    }
    
    res.json({ 
        mensagem: 'Sorteio realizado com sucesso!', 
        total_participantes: participantes.length 
    });
});

// Ver resultado
app.get('/resultado/:nome', (req, res) => {
    const { nome } = req.params;
    
    if (Object.keys(sorteioResultado).length === 0) {
        return res.status(400).json({ erro: 'Sorteio ainda não foi realizado' });
    }
    
    if (!sorteioResultado[nome]) {
        return res.status(404).json({ erro: 'Participante não encontrado no sorteio' });
    }
    
    res.json({
        tirador: nome,
        tirou: sorteioResultado[nome]
    });
});

// Resetar sistema
app.post('/resetar', (req, res) => {
    participantes = [];
    sorteioResultado = {};
    res.json({ mensagem: 'Sistema resetado com sucesso' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
