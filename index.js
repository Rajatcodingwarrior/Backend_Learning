const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/facebook', (req,res) => {
  res.send('This is facebook')
})

app.get('/instagram', (req,res) => {
  res.send('This is instagram')
})

app.get('/rajat',(req,res)=>{
  res.send('<h1>hi myself rajat</h1>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
