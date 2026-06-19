const fs = require('fs');

module.exports = (
    req,
    res,
    next
) => {

    const log = {

        date: new Date(),

        method: req.method,

        url: req.originalUrl,

        query: req.query,

        userAgent:
            req.headers['user-agent']

    };

    fs.appendFileSync(
        './logs/requests.json',
        JSON.stringify(log) + '\n'
    );

    next();
};