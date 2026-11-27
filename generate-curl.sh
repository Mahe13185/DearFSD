#!/usr/bin/env bash

# DearFSD - cURL Command Generator (Pure Bash - No Python Needed)

echo "================================================================="
echo "🚀 Faculty CRUD - cURL Command Generator (Bash)"
echo "================================================================="

if [ -n "$1" ]; then
    raw_url="$1"
else
    echo ""
    read -r -p "Enter your Render URL (e.g., https://file-persistent-app-ryhk.onrender.com): " raw_url
fi

# Trim whitespace
url=$(echo "$raw_url" | xargs)

if [ -z "$url" ]; then
    echo "❌ No URL entered. Exiting."
    exit 1
fi

# Ensure https:// scheme
if [[ ! "$url" =~ ^https?:// ]]; then
    url="https://$url"
fi

# Strip trailing slash
url="${url%/}"

# Strip /api/v1/faculty if user pasted full path
url="${url%/api/v1/faculty*}"

endpoint="$url/api/v1/faculty"

echo ""
echo "================================================================="
echo "🎯 Target Endpoint: $endpoint"
echo "================================================================="

echo ""
echo "─────────────────────────────────────────────────────────────────"
echo "🍎 1. FOR MAC / LINUX / GIT BASH"
echo "─────────────────────────────────────────────────────────────────"
echo "# 1. CREATE (POST)"
echo "curl -X POST $endpoint -H \"Content-Type: application/json\" -d '{\"id\":6,\"name\":\"Dr.Kumar\",\"department\":\"CSE\",\"subject\":\"Java\"}'"
echo ""
echo "# 2. READ ALL (GET)"
echo "curl -X GET $endpoint"
echo ""
echo "# 3. READ BY ID (GET)"
echo "curl -X GET $endpoint/6"
echo ""
echo "# 4. UPDATE (PUT)"
echo "curl -X PUT $endpoint/6 -H \"Content-Type: application/json\" -d '{\"name\":\"Dr.Kumar\",\"department\":\"AI and DS\",\"subject\":\"Python\"}'"
echo ""
echo "# 5. DELETE (DELETE)"
echo "curl -X DELETE $endpoint/6"

echo ""
echo "─────────────────────────────────────────────────────────────────"
echo "🪟 2. FOR WINDOWS COMMAND PROMPT (CMD)"
echo "─────────────────────────────────────────────────────────────────"
echo ":: 1. CREATE (POST)"
echo "curl -X POST $endpoint -H \"Content-Type: application/json\" -d \"{\\\"id\\\":6,\\\"name\\\":\\\"Dr.Kumar\\\",\\\"department\\\":\\\"CSE\\\",\\\"subject\\\":\\\"Java\\\"}\""
echo ""
echo ":: 2. READ ALL (GET)"
echo "curl -X GET $endpoint"
echo ""
echo ":: 3. READ BY ID (GET)"
echo "curl -X GET $endpoint/6"
echo ""
echo ":: 4. UPDATE (PUT)"
echo "curl -X PUT $endpoint/6 -H \"Content-Type: application/json\" -d \"{\\\"name\\\":\\\"Dr.Kumar\\\",\\\"department\\\":\\\"AI and DS\\\",\\\"subject\\\":\\\"Python\\\"}\""
echo ""
echo ":: 5. DELETE (DELETE)"
echo "curl -X DELETE $endpoint/6"

echo ""
echo "─────────────────────────────────────────────────────────────────"
echo "⚡ 3. FOR WINDOWS POWERSHELL"
echo "─────────────────────────────────────────────────────────────────"
echo "# 1. CREATE (POST)"
echo "curl.exe -X POST $endpoint -H \"Content-Type: application/json\" -d '{\\\"id\\\":6,\\\"name\\\":\\\"Dr.Kumar\\\",\\\"department\\\":\\\"CSE\\\",\\\"subject\\\":\\\"Java\\\"}'"
echo ""
echo "# 2. READ ALL (GET)"
echo "curl.exe -X GET $endpoint"
echo ""
echo "# 3. READ BY ID (GET)"
echo "curl.exe -X GET $endpoint/6"
echo ""
echo "# 4. UPDATE (PUT)"
echo "curl.exe -X PUT $endpoint/6 -H \"Content-Type: application/json\" -d '{\\\"name\\\":\\\"Dr.Kumar\\\",\\\"department\\\":\\\"AI and DS\\\",\\\"subject\\\":\\\"Python\\\"}'"
echo ""
echo "# 5. DELETE (DELETE)"
echo "curl.exe -X DELETE $endpoint/6"

echo ""
echo "================================================================="
echo "✅ All commands generated successfully!"
echo "================================================================="
