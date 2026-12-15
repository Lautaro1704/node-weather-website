const request = require('postman-request')
require('dotenv').config()

const MapboxToken = process.env.MapboxToken;
const geocode = (address, callback) => {
    const url = 'https://api.mapbox.com/geocoding/v5/mapbox.places/' + encodeURIComponent(address) + '.json?access_token=' + MapboxToken

    request({ url: url, json: true, }, (error, { body }) => { 
        if (error) {
            callback('No fue posible conectarse con los servicios.', undefined)
        } else if (body.features.length === 0) {
            callback('No fue posible encontrar la locación deseada. Prueba otra vez.', undefined)
        } else {
            callback(undefined, {
                latitude: body.features[0].center[0],
                longitude: body.features[0].center[1],
                location: body.features[0].place_name
            })
        }
    })

}

module.exports = geocode