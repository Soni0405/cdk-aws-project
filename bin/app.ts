#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { MultiServiceStack } from '../src/stack';
import * as fs from 'fs';
import * as path from 'path';

const app = new cdk.App();

// Get CLI context
const env = app.node.tryGetContext('env');
const region = app.node.tryGetContext('region');

// Path to config directory
const configRoot = path.join(__dirname, '..', 'config');

// --- Validation ---
if (!region || !env) {
  console.error("❌ Both 'region' and 'env' must be provided. Example:");
  console.error("   cdk deploy -c region='us-east-1' -c env='dev'\n");
  process.exit(1);
}

// Get available regions from config folder
const availableRegions = fs.readdirSync(configRoot).filter(r => fs.statSync(path.join(configRoot, r)).isDirectory());

// Validate region
if (!availableRegions.includes(region)) {
  console.error(`❌ Invalid region: '${region}'`);
  console.error(`✅ Available regions: ${availableRegions.join(', ')}\n`);
  process.exit(1);
}

// Get available envs for selected region
const envPath = path.join(configRoot, region);
const availableEnvs = fs.readdirSync(envPath).filter(e => fs.statSync(path.join(envPath, e)).isDirectory());

// Validate env
if (!availableEnvs.includes(env)) {
  console.error(`❌ Invalid environment: '${env}'`);
  console.error(`✅ Available environments for region '${region}': ${availableEnvs.join(', ')}\n`);
  process.exit(1);
}

// --- Final Config Path ---
const configBasePath = path.join('config', region, env);

new MultiServiceStack(app, 'MultiServiceStack', {
  env: { region },
  configBasePath,
});
