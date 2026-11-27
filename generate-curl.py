#!/usr/bin/env python3
"""
DearFSD - cURL Command Generator for Faculty CRUD API
Generates ready-to-copy cURL commands for Mac/Linux, Windows CMD, and PowerShell.
"""

import sys
import re

def clean_url(raw_url: str) -> str:
    url = raw_url.strip()
    if not url:
        return ""
    # Ensure scheme
    if not url.startswith("http://") and not url.startswith("https://"):
        url = "https://" + url
    # Remove trailing slash
    url = url.rstrip("/")
    # If user pasted the full endpoint, strip /api/v1/faculty
    url = re.sub(r"/api/v1/faculty.*$", "", url)
    return url

def main():
    print("=" * 65)
    print("🚀 Faculty CRUD - cURL Command Generator")
    print("=" * 65)
    
    # Get URL from argument or interactive input
    if len(sys.argv) > 1:
        raw_url = sys.argv[1]
    else:
        try:
            raw_url = input("\nEnter your Render URL:\n(e.g., https://file-persistent-app-ryhk.onrender.com)\n👉 ").strip()
        except (KeyboardInterrupt, EOFError):
            print("\nExiting.")
            sys.exit(0)
            
    base_url = clean_url(raw_url)
    if not base_url:
        print("❌ Invalid URL entered. Please try again.")
        sys.exit(1)
        
    endpoint = f"{base_url}/api/v1/faculty"
    
    print("\n" + "=" * 65)
    print(f"🎯 Target Endpoint: {endpoint}")
    print("=" * 65)
    
    # --- 1. MAC / LINUX / GIT BASH ---
    print("\n" + "─" * 65)
    print("🍎 1. FOR MAC / LINUX / GIT BASH")
    print("─" * 65)
    print(f"""
# 1. CREATE (POST)
curl -X POST {endpoint} -H "Content-Type: application/json" -d '{{"id":6,"name":"Dr.Kumar","department":"CSE","subject":"Java"}}'

# 2. READ ALL (GET)
curl -X GET {endpoint}

# 3. READ BY ID (GET)
curl -X GET {endpoint}/6

# 4. UPDATE (PUT)
curl -X PUT {endpoint}/6 -H "Content-Type: application/json" -d '{{"name":"Dr.Kumar","department":"AI and DS","subject":"Python"}}'

# 5. DELETE (DELETE)
curl -X DELETE {endpoint}/6
""")

    # --- 2. WINDOWS COMMAND PROMPT (CMD) ---
    print("─" * 65)
    print("🪟 2. FOR WINDOWS COMMAND PROMPT (CMD)")
    print("─" * 65)
    print(f"""
:: 1. CREATE (POST)
curl -X POST {endpoint} -H "Content-Type: application/json" -d "{{\\"id\\":6,\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"CSE\\",\\"subject\\":\\"Java\\"}}"

:: 2. READ ALL (GET)
curl -X GET {endpoint}

:: 3. READ BY ID (GET)
curl -X GET {endpoint}/6

:: 4. UPDATE (PUT)
curl -X PUT {endpoint}/6 -H "Content-Type: application/json" -d "{{\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"AI and DS\\",\\"subject\\":\\"Python\\"}}"

:: 5. DELETE (DELETE)
curl -X DELETE {endpoint}/6
""")

    # --- 3. WINDOWS POWERSHELL ---
    print("─" * 65)
    print("⚡ 3. FOR WINDOWS POWERSHELL")
    print("─" * 65)
    print(f"""
# 1. CREATE (POST)
curl.exe -X POST {endpoint} -H "Content-Type: application/json" -d '{{\\"id\\":6,\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"CSE\\",\\"subject\\":\\"Java\\"}}'

# 2. READ ALL (GET)
curl.exe -X GET {endpoint}

# 3. READ BY ID (GET)
curl.exe -X GET {endpoint}/6

# 4. UPDATE (PUT)
curl.exe -X PUT {endpoint}/6 -H "Content-Type: application/json" -d '{{\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"AI and DS\\",\\"subject\\":\\"Python\\"}}'

# 5. DELETE (DELETE)
curl.exe -X DELETE {endpoint}/6
""")
    print("=" * 65)
    print("✅ All commands generated successfully!")
    print("=" * 65)

if __name__ == "__main__":
    main()
