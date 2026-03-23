// Criando o app usando o express
const express = require("express")
const app = express()

// Permite utilizar JSON na requisição
app.use(express.json())

const tarefas = [
    {
        id: 1,
        title: "Corrigir provas",
        descricao: "Corrigir provas de matemática",
        status: "pendente"
    }
]
app.get("/tarefas", (req, res) => {
    return res.json(tarefas)
})
app.get("/tarefas/:id", (req, res) => {
    const id = parseInt(req.params.id)
    const tarefa = tarefas.find(a => a.id === id)
    if (tarefa) {
        return res.json(tarefa)
    } else {
        res.status(404).json("Tarefa não encontrada")
    }

})


//Post Criar
app.post("/tarefas", (req, res) => {
    const titleCliente = req.body.title
    const descricaoCliente = req.body.descricao
    const statusCliente = req.body.status.toUpperCase()


    const statusValidos = ["PENDENTE", "EM ANDAMENTO", "CONCLUIDA"]

    if (!statusValidos.includes(statusCliente)) {
        return res.status(400).json({ erro: "O STATUS PRECISA SER UMAS DESSAS OPÇÕES: PENDENTE, EM ANDAMENTO OU CONCLUIDA " })
    }

    if (!titleCliente || titleCliente.length <= 1 || !descricaoCliente || descricaoCliente.length <= 1 || !statusCliente) {
        return res.status(400).json({ erro: "Título (maior que 1 caractere), descrição e status são obrigatórios" })
    }

    const novaTarefa = {
        id: tarefas.length + 1,
        title: titleCliente,
        descricao: descricaoCliente,
        status: statusCliente
    }

    tarefas.push(novaTarefa)
    return res.status(201).send()
})

app.delete("/tarefas/:id", (req, res) => {
    const id = parseInt(req.params.id)
    const index = tarefas.findIndex(a => a.id === id)

    if (index === -1) {
        return res.status(404).json("Tarefa não encontrada")
    }

    const tarefaRemovida = tarefas.splice(index, 1)
    return res.status(204).json("Tarefa deletada com sucesso!")

})

app.put("/tarefas/:id", (req, res) => {
    const id = parseInt(req.params.id)

    const tarefa = tarefas.find(t => t.id === id)

    if (!tarefa) {
        return res.status(404).json({ error: "Essa tarefa não existe" })
    }

    const { titulo, descricao, status } = req.body

    if (tarefa.status === "CONCLUIDA") {
        return res.status(400).json({ error: "Esta tarefa já eta concluida! " })
    }

    const statusValidos = ["PENDENTE", "EM ANDAMENTO", "CONCLUIDA"]

    if (status && !statusValidos.includes(status)) {
        return res.status(400).json({ error: "Status inválido" })
    }

    if (titulo !== undefined) {
        if (titulo.trim() === "") {
            return res.status(400).json({ error: "Titulo não pode ser vazio" })
        }
        tarefa.titulo = titulo
    }

    if (descricao !== undefined) {
        tarefa.descricao = descricao
    }

    if (status !== undefined) {
        tarefa.status = status
    }

    return res.json(tarefa)

})



app.listen(3000, () => {
    console.log("Servidor rodando em https://localhost:3000")
})
