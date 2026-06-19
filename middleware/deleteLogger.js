const DeletedLog =
    require('../models/DeletedLog');

module.exports = async (
    doc,
    documentType
) => {

    if (!doc) {
        return;
    }

    await DeletedLog.create({

        documentId:
            doc._id.toString(),

        documentType

    });
};