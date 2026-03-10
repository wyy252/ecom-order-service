const app = require('./app')

const port = 3002

app.listen(port, () => {
  console.log(`order-service running on port ${port}`)
})