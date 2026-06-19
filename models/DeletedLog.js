const mongoose = require('mongoose');

const deletedLogSchema = new mongoose.Schema({

    documentId: String,

    documentType: String,

    deletedAt: {
        type: Date,
        default: Date.now
    }

});

module.exports =
    mongoose.model('DeletedLog', deletedLogSchema);