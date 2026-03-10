const test = require('node:test')
const assert = require('node:assert/strict')
const request = require('supertest')
const app = require('../src/app')

test('GET /health returns ok', async () => {
  const response = await request(app).get('/health')
  assert.equal(response.statusCode, 200)
  assert.equal(response.body.status, 'ok')
})

test('POST /orders creates a new order', async () => {
  const response = await request(app)
    .post('/orders')
    .send({ customer: 'Test User', total: 88.5 })

  assert.equal(response.statusCode, 201)
  assert.equal(response.body.customer, 'Test User')
})