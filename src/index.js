const express = require('express')

const app = express()
const port = 3002

app.use(express.json())

const orders = [
  { id: 1001, customer: 'Alice', total: 119.98, status: 'created' },
  { id: 1002, customer: 'Bob', total: 39.99, status: 'paid' }
]

app.get('/', (req, res) => {
  res.json({
    service: 'order-service',
    status: 'running'
  })
})

app.get('/health', (req, res) => {
  res.json({
    status: 'ok'
  })
})

app.get('/orders', (req, res) => {
  res.json(orders)
})

app.get('/orders/:id', (req, res) => {
  const orderId = Number(req.params.id)
  const order = orders.find((item) => item.id === orderId)

  if (!order) {
    return res.status(404).json({ message: 'Order not found' })
  }

  res.json(order)
})

app.post('/orders', (req, res) => {
  const { customer, total } = req.body

  if (!customer || total === undefined) {
    return res.status(400).json({ message: 'customer and total are required' })
  }

  const newOrder = {
    id: orders.length + 1001,
    customer,
    total,
    status: 'created'
  }

  orders.push(newOrder)
  res.status(201).json(newOrder)
})

app.listen(port, () => {
  console.log(`order-service running on port ${port}`)
})