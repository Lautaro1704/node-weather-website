const request = require('postman-request')

const forecast = (latitude, longitude, callback) => {
     const url = 'https://api.weatherstack.com/current?access_key=b9de1fd10b0d157b95200ee53e46bc6d&query='+ latitude+ ','+ longitude
    request({url, json: true}, (error, { body }) => {
        if (error) {
            callback('No fue posible conectarse con los servicios.', undefined)
        } else if (body.error) {
            callback('No fue posible encontrar la ubicación deseada, por favor, intente de nuevo.', undefined)
        } else {
            callback(undefined, body.current.weather_descriptions[0] + ', Afuera hacen: ' + body.current.temperature + '°C. ' + 'La sensación termica es de: ' + body.current.feelslike + '°.'
            )
        }
    })
}

module.exports = forecast 