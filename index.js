#!/usr/bin/env node

import fs from "fs";
import path from "path";

const projectName = process.argv[2];

if (!projectName) {
  console.log("❌ Please provide project name");
  process.exit(1);
}

const templatePath = "C:/Users/acer/Desktop/cicd1/htpl"; 
const targetPath = path.join(process.cwd(), projectName);

fs.cpSync(templatePath, targetPath, { recursive: true });

console.log("✅ Project created successfully!");
