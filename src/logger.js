'use strict';

const log4js = require('log4js');

log4js.configure({
    appenders: {
        file: {
            type: 'file',
            filename: './logs/logs.log',
            maxLogSize: 1024,
            backups: 3
        }
    },
    categories: {
        default: { appenders: ['file'], level: 'all' }
    }
});

var logger = log4js.getLogger('default');

module.exports = logger;
