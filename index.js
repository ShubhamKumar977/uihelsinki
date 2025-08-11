const http = require('http')
const cors = require('cors')
const app =  require('express')()
app.use(cors())
let resp = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]




app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})

app.get('/api/person', (request, response) => {
  response.json(resp)
})

app.get('/api/person/:id', (request, response) => {
    const id = request.params.id;
    const person = resp.find(p => p.id === id);
    if (person) {
        response.json(person);
    } else {
        response.status(404).send({ error: 'Person not found' });
    }
})


app.delete('/api/person/:id', (request, response) => {
    const id = request.params.id;
    resp = resp.filter(p => p.id !== id);
    response.status(204).end();
})

app.post('/api/person', (request, response) => {
    const newPerson = request.body;
    if (!newPerson.name || !newPerson.number) {
        return response.status(400).json({ error: 'Name or number missing' });
    }           

    if (resp.find(p => p.name === newPerson.name)) {
        return response.status(400).json({ error: 'Name must be unique' });
    }       
    newPerson.id = (Math.random() * 10000).toFixed(0);
    resp.push(newPerson);
    response.status(201).json(newPerson);
});

app.get('/info', (request, response) => {
  response.send("<h1>Phonebook has info for " + resp.length +" people!</h1>")
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpointasdad' })
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})