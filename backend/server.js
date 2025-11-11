const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')
const app = express()
const DATA_PATH = path.join(__dirname, '..', 'dummyData.json')
app.use(cors())
app.use(express.json())
function readData(){
  const raw = fs.readFileSync(DATA_PATH, 'utf8')
  return JSON.parse(raw)
}
function writeData(data){
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf8')
}
app.get('/restaurants', (req, res) => {
  try{
    const data = readData()
    res.json(data)
  }catch(e){
    res.status(500).json({error: 'read error'})
  }
})
app.post('/restaurants', (req, res) => {
  try{
    const restaurants = readData()
    const restaurant = req.body
    if (!restaurant.id) restaurant.id = Date.now()
    restaurants.push(restaurant)
    writeData(restaurants)
    res.status(201).json(restaurant)
  }catch(e){
    res.status(500).json({error: 'write error'})
  }
})
app.put('/restaurants/:id', (req, res) => {
  try{
    const id = parseInt(req.params.id)
    const restaurants = readData()
    const idx = restaurants.findIndex(r => r.id === id)
    if (idx === -1) return res.status(404).json({error: 'not found'})
    restaurants[idx] = req.body
    writeData(restaurants)
    res.json(restaurants[idx])
  }catch(e){
    res.status(500).json({error: 'write error'})
  }
})
app.delete('/restaurants/:id', (req, res) => {
  try{
    const id = parseInt(req.params.id)
    let restaurants = readData()
    restaurants = restaurants.filter(r => r.id !== id)
    writeData(restaurants)
    res.status(204).end()
  }catch(e){
    res.status(500).json({error: 'write error'})
  }
})
const port = 3001
app.listen(port, () => {
  console.log('listening', port)
})
