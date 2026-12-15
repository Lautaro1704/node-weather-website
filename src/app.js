const path = require('path')
const express = require('express')
const hbs = require('hbs')
const request = require('postman-request')
const geocode = require('./utils/geocode')
const forecast = require('./utils/forecast')
const app = express()

// Define paths for Express config
const publicDirectoryPath = path.join(__dirname,'../public')
const viewsPath = path.join(__dirname, '../templates/views')
const partialsPath = path.join(__dirname, '../templates/partials')

// Setup hbs engine and views location
app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)

// Setup static directory to serve
app.use(express.static(publicDirectoryPath))

app.get('', (req, res) => {
    res.render('index', {
        title: 'Weather App',
        name: 'Lautaro'
    })
})

app.get('/about', (req,res) => {
    res.render('about', {
        title: 'Sobre Mi',
        name: 'Lautaro'
    })
})

app.get('/help', (req,res) => {
    res.render('help', {
        title: 'Pagina de Ayuda',
        helpTxt: 'Si estas perdido, podes probar hacer esto: ...',
        name: 'Lautaro'
    })
})

app.get('/clima', (req, res) => {
    
    if (!req.query.address) {
        return res.send({
            error: 'Tienes que ingresar una dirección.'
        })
    } else {

        geocode(req.query.address, (error, { latitude, longitude, location} = {}) => {
            if (error) {
                return res.send({error})
            }

            forecast(latitude, longitude, (error, forecastData) => {
                if (error) {
                    return res.send({error})
                }

                res.send({
                    forecast: forecastData,
                    location,
                    address: req.query.address
                })
            })  
        })
    }
})

app.get('/help/*splat', (req, res) => {
    res.render('help404', {
        title: 'Error 404',
        notFoundTxt: 'No se halló el articulo de Ayuda.',
        name: 'Lautaro'
    })
})

app.get('/productos', (req,res) => {
    if (!req.query.search) {
        return res.send({
            error: 'Tienes que ingresar un término de búsqueda.'
        })
    }

    console.log(req.query.search)
    res.send({
        products: []
    })
})

app.get('/*splat', (req, res) => {
    res.render('404', {
        title: 'Error 404',
        notFoundTxt: 'Nada por Aqui...',
        name: 'Lautaro'
    })
})

app.listen(3000, () => {
    console.log('Server up port 3000.')
})