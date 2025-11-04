const express = require('express');
const db = require("./database/client");
const UserModel = require('./database/models/user.model')

const server = express();

server.use(express.json());

db()

server.get('/users', async (request, response) => {
  try {
    const users = await UserModel.find({});
    
    response.status(200).json(users);
  } catch (error) {
    response.status(500).send(error.message)
  }
})

server.get('/users/:id', async (request, response) => {
  try {
    const { id } = request.params

    const user = await UserModel.findById(id);

    response.status(200).json(user);
  } catch (error) {
    response.status(500).send(error.message)
  }
})

server.patch('/users/:id', async (request, response) => {
  try {
    const id = request.params.id

    const { email, password, firstName, lastName } = request.body

    const user = await UserModel.findByIdAndUpdate(id, {
      email,
      password,
      firstName,
      lastName
    }, {new: true});

    response.status(200).json(user);
  } catch (error) {
    response.status(500).send(error.message)
  }
})

server.delete('/users/:id', async (request, response) => {
  try {
    const { id } = request.params

    const user = await UserModel.findByIdAndDelete(id);

    response.status(200).json(user)
  } catch (error) {
    response.status(500).send(error.message)
  }
})

server.post('/users', async (request, response) => {
  try {

    const user = request.body

    const userExists = await UserModel.findOne({ email: user.email });

    if (userExists) {
      throw new Error("User Already exists!")
    }

    await UserModel.create(request.body);
  
    response.status(201).json(user);
  } catch (error) {
    response.status(500).json({
      "message": error.message
    })
  }
})

server.listen(process.env.PORT, () => {
  console.log('server is running!')
})