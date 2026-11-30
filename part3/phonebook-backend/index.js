require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const Person = require('./models/person')

const app = express()
app.use(express.static('dist'))
app.use(express.json())
morgan.token('body', request => JSON.stringify(request.body))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))


let persons = []

app.get('/api/persons', (request, response) => {
    Person.find({}).then(people => {
        response.json(people)
    })
})

app.get('/info', (request, response) => {
    let content = `Phonebook has info for ${persons.length} people <br /> ${Date()}`
    response.send(content)
})

app.get('/api/persons/:id', (request, response) => {
    Person.findById(request.params.id).then(person => {
        if (person) {
            response.json(person)
        } else {
            response.status(404).end
        }
    })
})

app.delete('/api/persons/:id', (request, response) => {
    Person.findByIdAndDelete(request.params.id)
    .then(result => {
        response.status(204).end()
    })
})

const generateId = () => {
    let id
    do {
        id = Math.floor(Math.random() * 1000000)
    } while (persons.find(p => p.id === id))

    return String(id)
}

app.post('/api/persons', (request, response) => {

    if (!request.body) {
        return response.status(400).json({
            error: 'empty entry'
        })
    }

    // const repeatName = persons.find(p => p.name === request.body.name)

    if (!request.body.name) {
        return response.status(400).json({
            error: 'name missing'
        })
    } else if (!request.body.number) {
        return response.status(400).json({
            error: 'number missing'
        })
    }

    // else if (repeatName) {
    //     return response.status(400).json({
    //         error: 'name must be unique'
    //     })
    // }

    const person = new Person({
        id: generateId(),
        name: request.body.name,
        number: request.body.number
    })

    person.save().then(savedPerson => {
        response.json(savedPerson)
    })
})

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
