#!/usr/bin/env node

/**
 * DearFSD - cURL Command Generator (Node.js - No Python Needed)
 * Works across Windows CMD, PowerShell, Mac, and Linux.
 */

import readline from "readline";

function cleanUrl(rawUrl) {
  let url = (rawUrl || "").trim();
  if (!url) return "";
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  url = url.replace(/\/+$/, "");
  url = url.replace(/\/api\/v1\/faculty.*$/, "");
  return url;
}

function printCommands(endpoint) {
  console.log("\n=================================================================");
  console.log(`🎯 Target Endpoint: ${endpoint}`);
  console.log("=================================================================");

  console.log("\n─────────────────────────────────────────────────────────────────");
  console.log("🍎 1. FOR MAC / LINUX / GIT BASH");
  console.log("─────────────────────────────────────────────────────────────────");
  console.log(`# 1. CREATE (POST)
curl -X POST ${endpoint} -H "Content-Type: application/json" -d '{"id":6,"name":"Dr.Kumar","department":"CSE","subject":"Java"}'

# 2. READ ALL (GET)
curl -X GET ${endpoint}

# 3. READ BY ID (GET)
curl -X GET ${endpoint}/6

# 4. UPDATE (PUT)
curl -X PUT ${endpoint}/6 -H "Content-Type: application/json" -d '{"name":"Dr.Kumar","department":"AI and DS","subject":"Python"}'

# 5. DELETE (DELETE)
curl -X DELETE ${endpoint}/6`);

  console.log("\n─────────────────────────────────────────────────────────────────");
  console.log("🪟 2. FOR WINDOWS COMMAND PROMPT (CMD)");
  console.log("─────────────────────────────────────────────────────────────────");
  console.log(`:: 1. CREATE (POST)
curl -X POST ${endpoint} -H "Content-Type: application/json" -d "{\\"id\\":6,\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"CSE\\",\\"subject\\":\\"Java\\"}"

:: 2. READ ALL (GET)
curl -X GET ${endpoint}

:: 3. READ BY ID (GET)
curl -X GET ${endpoint}/6

:: 4. UPDATE (PUT)
curl -X PUT ${endpoint}/6 -H "Content-Type: application/json" -d "{\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"AI and DS\\",\\"subject\\":\\"Python\\"}"

:: 5. DELETE (DELETE)
curl -X DELETE ${endpoint}/6`);

  console.log("\n─────────────────────────────────────────────────────────────────");
  console.log("⚡ 3. FOR WINDOWS POWERSHELL");
  console.log("─────────────────────────────────────────────────────────────────");
  console.log(`# 1. CREATE (POST)
curl.exe -X POST ${endpoint} -H "Content-Type: application/json" -d '{\\"id\\":6,\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"CSE\\",\\"subject\\":\\"Java\\"}'

# 2. READ ALL (GET)
curl.exe -X GET ${endpoint}

# 3. READ BY ID (GET)
curl.exe -X GET ${endpoint}/6

# 4. UPDATE (PUT)
curl.exe -X PUT ${endpoint}/6 -H "Content-Type: application/json" -d '{\\"name\\":\\"Dr.Kumar\\",\\"department\\":\\"AI and DS\\",\\"subject\\":\\"Python\\"}'

# 5. DELETE (DELETE)
curl.exe -X DELETE ${endpoint}/6`);

  console.log("\n=================================================================");
  console.log("✅ All commands generated successfully!");
  console.log("=================================================================\n");
}

const argUrl = process.argv[2];

if (argUrl) {
  const url = cleanUrl(argUrl);
  if (!url) {
    console.error("❌ Invalid URL entered.");
    process.exit(1);
  }
  printCommands(`${url}/api/v1/faculty`);
} else {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("=================================================================");
  console.log("🚀 Faculty CRUD - cURL Command Generator");
  console.log("=================================================================");

  rl.question(
    "\nEnter your Render URL (e.g., https://file-persistent-app-ryhk.onrender.com):\n👉 ",
    (answer) => {
      rl.close();
      const url = cleanUrl(answer);
      if (!url) {
        console.error("❌ Invalid URL entered.");
        process.exit(1);
      }
      printCommands(`${url}/api/v1/faculty`);
    }
  );
}
