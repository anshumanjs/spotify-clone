const express = require('express')
const path = require('path');
const { rootCertificates } = require('tls')
const app = express()
const port = 3000



app.get('/', (req, res) => {
  res.send("hello world")

})

app.post('/about', (req, res) => {
  res.sendFile('views/new.html', { root: __dirname })
})

app.get('/about', (req,res)=>{
  res.sendFile('index.html',{root:__dirname})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


