// Mongoose: biblioteca que conecta o Node.js ao MongoDB, permitindo criar modelos e fazer queries
import mongoose from 'mongoose'

// Body-parser: interpreta o corpo das requisições HTTP (form data e JSON) e disponibiliza em req.body
import bodyParser from 'body-parser'

// Express: framework que facilita a criação de servidores e rotas HTTP no Node.js
import express from 'express'

// CORS: permite que o frontend (em outra porta/domínio) acesse a API sem ser bloqueado pelo navegador
import cors from 'cors'

// Importa o model Tasks e Users, que representa a coleção de tarefas e usuários no MongoDB
import tasks from './models/tasks.js'
import users from './models/users.js'
// Bcrypt: biblioteca para criptografar senhas antes de salvar no banco
import bcrypt from 'bcrypt'

// Dotenv: carrega as variáveis do arquivo .env (como MONGO_URI) para process.env
import 'dotenv/config'


const app = express()

// Conecta ao MongoDB usando a URI definida no .env
// .then() confirma a conexão, .catch() captura erros de conexão
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Banco conectado com sucesso!')
}).catch((err) => {
    console.log('Erro ao conectar no banco: ' + err)
})

app.use(cors({ origin: 'http://localhost:5173' }))

app.use(express.static('.'))
// Permite receber dados de formulários HTML (application/x-www-form-urlencoded)
app.use(bodyParser.urlencoded({ extended: true }))
// Permite receber dados no formato JSON no corpo da requisição
app.use(bodyParser.json())

//CREATE USER
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body
        const exists = await users.findOne({username: username})
        const regex = /^[a-zA-Z0-9À-ÿ]+$/
        
        if(password.length < 6 || username.length > 15 || !regex.test(username)) res.status(400).json({ error: true })
        if(exists) res.status(400).json({ error: true, message: "Usuário já existe!" })

        // Criptografa a senha antes de salvar, o número 10 é o custo do hash
        const hashed = await bcrypt.hash(password, 10)
        const data = await users.create({ username: username, password: hashed })
        res.json(data.id)

    } catch(err) {
        res.status(400).json({ error: 'Não foi possível criar usuário!' })
    }
})

// READ USER
app.post('/users', async (req, res) => {

    try {
        const { username, password } = req.body
        const user = await users.findOne({username: username})
        if (!user) res.status(400).json({ error: true, message: "Este usuário não foi encontrado" })
        
        const validate = await bcrypt.compare(password, user.password)
        if (validate) res.json(user._id)
        else res.status(400).json({ error: true, message: "Senha incorreta!" })
    } catch {
        res.status(400).json({ error: true, message: "Este usuário não foi encontrado" })
    }
})

//CREATE TASKS
app.post('/create', async (req, res) => {
    try {
        const { Title, Text, id } = req.body
        // tasks.create() insere um novo documento na coleção Tasks do MongoDB
        const data = await tasks.create({ title: Title, text: Text, owner: id })
        res.json(data)
    }
    catch {
        res.status(400).json({ error: 'Não foi possível criar tarefa!' })
    }
})

//READ TASKS
app.post('/tasks', async (req, res) => {
    try {
        const id = req.body.id
        // tasks.find() busca todos os documentos da coleção Tasks no MongoDB
        const data = await tasks.find({ owner: req.body.id })
        res.json(data)
    }
    catch {
        res.status(400).json({ error: 'Nenhuma tarefa encontrada!' })
    }
})

//UPDATE TASKS
app.patch('/Edit', async (req, res) => {
    try {
        const { id, title, text } = req.body
        // findByIdAndUpdate() busca o documento pelo _id e atualiza os campos informados
        // { new: true } faz retornar o documento já atualizado, não o antigo
        const data = await tasks.findByIdAndUpdate(id, { title: title, text: text }, { new: true })
        res.json(data)
    } catch {
        res.status(400).json({ error: 'Não foi possível editar tarefa!' })
    }
})

//DELETE TASKS
app.delete('/delete', async (req, res) => {
    try {
        const { id } = req.body
        // findByIdAndDelete() busca o documento pelo _id e o remove da coleção
        const data = await tasks.findByIdAndDelete(id)
        res.json(req.body)
    }
    catch (err) {
        res.status(400).json({ error: 'Não foi possível deletar tarefa!' })
    }
})

const porta = 3300
app.listen(porta, () => {
    console.log('Servidor rodando na porta:', porta)
})
