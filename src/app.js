import express from 'express'
import cors from 'cors'
import { errorHandler } from './middlewares/errorHandler.js'
import { conn } from './config/sequelize.js'

import { tarefaModel } from './features/tarefa/tarefaModel.js'; 

import tarefaRoutes from './features/tarefa/tarefaRoutes.js'

const app = express();

app.use('/api/tarefa', tarefaRoutes);

conn.sync()

// Permite interagir com o front-end
app.use(cors({
    origin: '*',
    methods: ["GET", 'PUT', 'POST', 'DELETE'],
    credentials: true
}))

app.use(express.json())

// 404
app.use((req, res) => {
    res.status(404).json({mensagem: "Rota não existe!"})
})

// Erro handler
app.use(errorHandler)

export default app;