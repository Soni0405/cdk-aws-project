import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';

interface RdsProps {
  identifier: string;
  engine: string;
  instanceType: string;
  storageGB: number;
  username: string;
  password: string;
}

export class RdsConstruct extends Construct {
  constructor(scope: Construct, id: string, props: RdsProps) {
    super(scope, id);

    const vpc = new ec2.Vpc(this, `${props.identifier}-vpc`);

    new rds.DatabaseInstance(this, props.identifier, {
      vpc,
      databaseName: props.identifier,
      engine: this.getEngine(props.engine),
      instanceType: new ec2.InstanceType(props.instanceType),
      allocatedStorage: props.storageGB,
      credentials: rds.Credentials.fromPassword(
        props.username,
        new rds.DatabaseSecret(this, `${props.identifier}-secret`, {
          username: props.username,
          secretName: `${props.identifier}-db-credentials`,
        }).secretValueFromJson('password')
      ),
      publiclyAccessible: true,
    });
  }

  private getEngine(engine: string): rds.IInstanceEngine {
    switch (engine) {
      case 'POSTGRES': return rds.DatabaseInstanceEngine.postgres({ version: rds.PostgresEngineVersion.VER_15 });
      case 'MYSQL': return rds.DatabaseInstanceEngine.mysql({ version: rds.MysqlEngineVersion.VER_8_0 });
      default: throw new Error(`Unsupported RDS engine: ${engine}`);
    }
  }
}
