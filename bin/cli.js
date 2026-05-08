#!/usr/bin/env node

const { processJSON, readInput } = require('../src/index');

const args = process.argv.slice(2);
const options = {};
let filePath = null;

for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
        case '-q': case '--query': options.query = args[++i]; break;
        case '-p': case '--pick': options.pick = args[++i]; break;
        case '-o': case '--omit': options.omit = args[++i]; break;
        case '-f': case '--flatten': options.flatten = true; break;
        case '-k': case '--keys': options.keys = true; break;
        case '-v': case '--values': options.values = true; break;
        case '-c': case '--count': options.count = true; break;
        case '-m': case '--minify': options.minify = true; break;
        case '-i': case '--indent': options.indent = parseInt(args[++i]); break;
        case '-h': case '--help': showHelp(); process.exit(0);
        default: filePath = args[i];
    }
}

function showHelp() {
    console.log(`
  json-clean - CLI JSON processor

  Usage: jc [options] [file]

  Options:
    -q, --query <path>    Query nested value (e.g., "data.users.0.name")
    -p, --pick <keys>     Pick only these keys (comma-separated)
    -o, --omit <keys>     Omit these keys (comma-separated)
    -f, --flatten         Flatten nested objects
    -k, --keys            Output only keys
    -v, --values          Output only values
    -c, --count           Count items/keys
    -m, --minify          Minify output
    -i, --indent <n>      Set indent (default: 2)
    -h, --help            Show help

  Examples:
    cat data.json | jc -q "users"
    jc data.json -p "name,email"
    jc data.json -o "password,token" -m
    cat data.json | jc -f
    jc data.json -k
`);
}

try {
    const input = readInput(filePath);
    const result = processJSON(input, options);
    console.log(result);
} catch (e) {
    console.error(`Error: ${e.message}`);
    process.exit(1);
}
