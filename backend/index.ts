import express from "express"
import cors from "cors"
import { prisma } from "./lib/prisma.js"


const app = express()

app.use(cors())
app.use(express.json())

app.post("/usuario", async (req, res) => {
  try {
    const users = await prisma.usuario.create({
      data: {
        email: req.body.email,
        nome: req.body.name,
        age: Number(req.body.age),
      },
    })

    return res.status(201).json(users)
  } catch (err) {
    if (err instanceof Error) {
      return res.status(500).json({ erro: err.message })
    }
    return res.status(500).json({ erro: "Erro desconhecido" })

  }
})

app.get("/usuario" , async (req, res) => {
  try {
    const { name, email, age } = req.query

    const userss = await prisma.usuario.findMany({
      where: {
        ...(name && { nome: String(name) }),
        ...(email && { email: String(email) }),
        ...(age && {age: Number(age) }),
      },
    })

    return res.status(200).json(userss)
  } catch (err) {
    if (err instanceof Error) {
      return res.status(500).json({ erro: err.message })
    }
    return res.status(500).json({ erro: "Erro desconhecido" })
  }
})


app.put("/usuario/:id" , async (req, res) => {
  try {
    const { id } = req.params
    const { email, name, age} = req.body

    const users = await prisma.usuario.update({
      where: { id: Number(id) },
      data: {
        ...(email && { email }),
        ...(name && { nome: name }),
        ...(age && { age: Number(age) }),
      },
    })
    return res.json(users)
  } catch (error) { 
    if (error instanceof Error) {
      return res.status(500).json({ erro: error.message })
    }
    return res.status(500).json({ error: "Erro desconhecido " })
  }
})


app.delete("/usuario/:id" , async (req, res) =>{
  try {
    await prisma.usuario.delete({
      where: { id: Number(req.params.id) },
    })

    return res.status(200).json({ message: "Usuário deletado com sucesso" })
  } catch (error) {
    if ( error instanceof Error) {
      return res.status(500).json({ erro: error.message })
    }
    return res.status(500).json({error: "Erro desconhecido" })
  }
})

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000")
})


