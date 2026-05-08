# json-clean (jc)

CLI JSON processor. Query, filter, flatten, and transform JSON from the command line.

## Install

```bash
npm install -g json-clean-cli
```

## Usage

```bash
# Query nested values
cat data.json | jc -q "users.0.name"

# Pick specific keys
jc data.json -p "name,email"

# Omit sensitive keys
jc data.json -o "password,token,secret"

# Flatten nested objects
cat data.json | jc -f

# Get keys only
jc data.json -k

# Count items
jc data.json -q "users" -c

# Minify
jc data.json -m

# Combine operations
cat api-response.json | jc -q "data.results" -p "id,name" -i 4
```

## Options

| Flag | Description |
|------|-------------|
| `-q, --query <path>` | Query nested value (dot notation) |
| `-p, --pick <keys>` | Pick only specified keys |
| `-o, --omit <keys>` | Remove specified keys |
| `-f, --flatten` | Flatten nested objects |
| `-k, --keys` | Output only keys |
| `-v, --values` | Output only values |
| `-c, --count` | Count items/keys |
| `-m, --minify` | Minify output |
| `-i, --indent <n>` | Set indentation (default: 2) |

## License

MIT
