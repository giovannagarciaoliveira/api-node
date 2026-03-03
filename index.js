const express = require('express');
const app = express();
const porta = 3000;
/*
app.get('/ola/:nome', (requisicao, resposta) => {
    const nomeUsuario = requisicao.params.nome; 
    resposta.send('Olá, ' + nomeUsuario + '! Seja muito bem-vindo ao nosso servidor.');
});

app.listen(porta, () => {console.log('Servidor rodando na porta' + porta);

});*/


const tecnologias = [
    { id: 1, nome: 'JavaScript', area: 'Fullstack'},
    { id: 2, nome: 'Python', area: 'Dados'},
    { id: 3, nome: 'Java', area: 'Corporativo'}];

app.get('/tecnologias', (req, res)=> {res.json(tecnologias);});

app.get('/tecnologias/:id', (req, res) => {const idEscolhido = req.params.id;
     const resultado = tecnologias.find(t => t.id == idEscolhido);

     if (resultado) {res.json(resultado);
     } else {
        res.status(404).send('Tecnologia não encontrada no nosso banco.');
     }
    });

    app.listen(porta, () => {console.log('servidor ativo!');});
    
