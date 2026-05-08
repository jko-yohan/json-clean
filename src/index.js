const fs = require('fs');
const path = require('path');

function readInput(filePath) {
    if (filePath && filePath !== '-') {
        return fs.readFileSync(filePath, 'utf8');
    }
    return fs.readFileSync(0, 'utf8');
}

function pick(obj, keys) {
    const result = {};
    keys.forEach(k => { if (k in obj) result[k] = obj[k]; });
    return result;
}

function omit(obj, keys) {
    const result = { ...obj };
    keys.forEach(k => delete result[k]);
    return result;
}

function flatten(obj, prefix = '', result = {}) {
    for (const key in obj) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
            flatten(obj[key], fullKey, result);
        } else {
            result[fullKey] = obj[key];
        }
    }
    return result;
}

function query(obj, path) {
    return path.split('.').reduce((acc, key) => {
        if (acc == null) return undefined;
        if (/^\d+$/.test(key)) return acc[parseInt(key)];
        return acc[key];
    }, obj);
}

function processJSON(input, options) {
    let data = JSON.parse(input);

    if (options.query) {
        data = query(data, options.query);
    }

    if (options.pick && Array.isArray(data)) {
        const keys = options.pick.split(',');
        data = data.map(item => pick(item, keys));
    } else if (options.pick) {
        data = pick(data, options.pick.split(','));
    }

    if (options.omit && Array.isArray(data)) {
        const keys = options.omit.split(',');
        data = data.map(item => omit(item, keys));
    } else if (options.omit) {
        data = omit(data, options.omit.split(','));
    }

    if (options.flatten) {
        if (Array.isArray(data)) {
            data = data.map(item => flatten(item));
        } else {
            data = flatten(data);
        }
    }

    if (options.keys) {
        data = Object.keys(data);
    }

    if (options.values) {
        data = Object.values(data);
    }

    if (options.count) {
        data = Array.isArray(data) ? data.length : Object.keys(data).length;
    }

    if (options.minify) {
        return JSON.stringify(data);
    }

    return JSON.stringify(data, null, options.indent || 2);
}

module.exports = { processJSON, readInput };
