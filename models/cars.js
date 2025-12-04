const {model, Schema} = require('mongoose')

const carSchema = new Schema ({
    name: {required: true, type: String},
    model: {required: true, type: Number},
    description: {required: true, type: String},
})

const Cars = model('Cars', carSchema)

module.exports = Cars