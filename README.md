# Multi-Tier AWS Infrastructure with AWS CDK

This project provisions AWS infrastructure using the [AWS Cloud Development Kit (CDK)](https://docs.aws.amazon.com/cdk/latest/guide/home.html).  
It supports **multi-region** and **multi-environment** deployments with configurable resources such as:

- **S3 Buckets**
- **Redis (Elasticache)**
- **RDS (Relational Database Service)**
- **Lambda Functions**
- **API Gateway**

---

## 📂 Project Structure


- **`app.ts`** → Entry point of the CDK app.
- **`stack.ts`** → Loads resources based on config and initializes constructs.
- **`lib/`** → Custom constructs for AWS resources (Lambda, API Gateway, S3, RDS, Redis).
- **`config/`** → Region & environment-specific YAML files defining resources.

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) (>= 18.x recommended)
- AWS CLI configured with credentials:
  ```bash
  aws configure

## Install Dependencies
npm install

## Create environment-specific config files under:
config/{{ region }}/{{ env }}/resources.yaml

## Before deploying to a new region/environment, bootstrap CDK:
cdk bootstrap -c region={{ region }} -c env={{ environment }}

## Deploy all resources defined in the config:
npm run deploy -c region={{ region }} -c env={{ environment }}

## To remove all resources created by this stack:
cdk destroy -c region={{ region }} -c env={{ environment }}
