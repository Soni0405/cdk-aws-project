import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as path from 'path';

export interface LambdaConstructProps {
  name: string;
  handler: string;
  runtime: string;
  codePath: string;
  environment?: { [key: string]: string };
  memorySize?: number;
  timeout?: number;
  description?: string;
}

export class LambdaConstruct extends Construct {
  public readonly lambdaFn: lambda.Function;

  constructor(scope: Construct, id: string, props: LambdaConstructProps) {
    super(scope, id);

    const runtime = this.getRuntime(props.runtime);

    this.lambdaFn = new lambda.Function(this, props.name, {
      functionName: props.name,
      runtime,
      handler: props.handler,
      code: lambda.Code.fromAsset(path.resolve(props.codePath)),
      environment: props.environment,
      memorySize: props.memorySize ?? 128,
      timeout: cdk.Duration.seconds(props.timeout ?? 10),
      description: props.description,
    });

    new cdk.CfnOutput(this, `${props.name}Output`, {
      value: this.lambdaFn.functionName,
    });
  }

  private getRuntime(runtime: string): lambda.Runtime {
    switch (runtime) {
      case 'NODEJS_18_X': return lambda.Runtime.NODEJS_18_X;
      case 'NODEJS_16_X': return lambda.Runtime.NODEJS_16_X;
      case 'PYTHON_3_11': return lambda.Runtime.PYTHON_3_11;
      case 'PYTHON_3_9': return lambda.Runtime.PYTHON_3_9;
      case 'JAVA_17': return lambda.Runtime.JAVA_17;
      default:
        throw new Error(`Unsupported runtime: ${runtime}`);
    }
  }
}
