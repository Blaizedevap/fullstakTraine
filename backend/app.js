const express = require('express')

const app = express()

app.use(express.json())// avec ca express prend tout requette qui a comme content-Type : Application/json


app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});


app.post('/api/stuff',(req,res,next)=>{
  console.log(req.body)
  res.json({
    message:'objet creer'
  })
})

app.get('/api/stuff',(req, res, next)=>{    
   const stuff = [
    {
        _id:'oeihzeoi',
        title:'mon premier objet',
        description:'les info',
        imageUrl:'https://cdn.pixabay.com/photo/2019/06/11/18/56/camera-4267692_1280.jpg',
        price:4000,
        userId:'myId'
    },
    {
        _id: 'oeihfzeomoihi',
      title: 'Mon deuxième objet',
      description: 'Les infos de mon deuxième objet',
      imageUrl: 'https://cdn.pixabay.com/photo/2019/06/11/18/56/camera-4267692_1280.jpg',
      price: 2900,
      userId: 'qsomihvqios',
    }
   ]
   res.status(200).json(stuff)
})

module.exports = app



















