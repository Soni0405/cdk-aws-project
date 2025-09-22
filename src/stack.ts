import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { LambdaConstruct } from '../lib/lambda-construct';
import { ApiGatewayConstruct } from '../lib/apigateway-construct';
import { S3Construct } from '../lib/s3-construct';
import { RdsConstruct } from '../lib/rds-construct';
import { RedisConstruct } from '../lib/redis-construct';
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';

interface MultiServiceStackProps extends cdk.StackProps {
  configBasePath: string;
}

export class MultiServiceStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: MultiServiceStackProps) {
    super(scope, id, props);
    
    const filePath = path.join(props.configBasePath, 'resources.yaml');
    const config: any = yaml.load(fs.readFileSync(filePath, 'utf8'));

    const lambdaMap: Record<string, LambdaConstruct> = {};

    if (config.lambdaFunction) {
      for (const lambdaDef of config.lambdaFunction) {
        const lambdaConstruct = new LambdaConstruct(this, lambdaDef.name, lambdaDef);
        lambdaMap[lambdaDef.name] = lambdaConstruct;
      }
    }

    if (config.apiGateway) {
      if (config.apiGateway.lambdafunction) {
      const targetLambda = lambdaMap[config.apiGateway.lambdafunction];
      new ApiGatewayConstruct(this, config.apiGateway.name, {...config.apiGateway, lambdaFn: targetLambda.lambdaFn});
    } 
      else {
      console.log(`⚠️ No Lambda function specified for API Gateway "${config.apiGateway.name}". Skipping attachment.`);
      }
    }

    if (config.s3Buckets) {
      for (const bucketDef of config.s3Buckets) {
        new S3Construct(this, bucketDef.name, bucketDef);
      }
    }

    if (config.rdsInstances) {
      for (const rdsDef of config.rdsInstances) {
        new RdsConstruct(this, rdsDef.identifier, rdsDef);
      }
    }

    if (config.redisClusters) {
      for (const redisDef of config.redisClusters) {
        new RedisConstruct(this, redisDef.name, redisDef);
      }
    }
  }
}
