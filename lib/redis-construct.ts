import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as elasticache from 'aws-cdk-lib/aws-elasticache';

interface RedisProps {
  name: string;
  nodeType: string;
  numNodes: number;
}

export class RedisConstruct extends Construct {
  constructor(scope: Construct, id: string, props: RedisProps) {
    super(scope, id);

    const vpc = new ec2.Vpc(this, `${props.name}-vpc`);

    const subnetGroup = new elasticache.CfnSubnetGroup(this, `${props.name}-subnet`, {
      description: `Subnet group for ${props.name}`,
      subnetIds: vpc.privateSubnets.map(sub => sub.subnetId),
      cacheSubnetGroupName: `${props.name}-subnet-group`,
    });

    new elasticache.CfnCacheCluster(this, props.name, {
      clusterName: props.name,
      engine: 'redis',
      cacheNodeType: props.nodeType,
      numCacheNodes: props.numNodes,
      cacheSubnetGroupName: subnetGroup.cacheSubnetGroupName!,
    });
  }
}
