const express = require('express');
const errorHandler = require('./middleware/errorHandling');
const app = express()
const port = 3000;

// parse application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }))

// parse application/json
app.use(express.json())

app.use('/', require('./routers/index'))


app.use(errorHandler)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
