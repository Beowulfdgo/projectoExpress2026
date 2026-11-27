const express = require('express')
const app = express()
const process.env.PORT = 3000

app.get('/', (req, res) => {
  res.send('Hello World Antonio!')
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})

