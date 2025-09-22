import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';

export interface ApiGatewayConstructProps {
  name: string;
  description?: string;
  stageName: string;
  lambdaFn: lambda.IFunction; // Lambda function to attach
}

export class ApiGatewayConstruct extends Construct {
  public readonly api: apigateway.RestApi;

  constructor(scope: Construct, id: string, props: ApiGatewayConstructProps) {
    super(scope, id);

    this.api = new apigateway.RestApi(this, props.name, {
      restApiName: props.name,
      description: props.description ?? "API Gateway created by CDK",
      deployOptions: {
        stageName: props.stageName,
      },
    });

    // Attach Lambda to root resource as GET
    const lambdaIntegration = new apigateway.LambdaIntegration(props.lambdaFn);

    this.api.root.addMethod("GET", lambdaIntegration);

    new cdk.CfnOutput(this, `${props.name}UrlOutput`, {
      value: this.api.url ?? "Something went wrong",
    });
  }
}
