import { Construct } from 'constructs';
import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';

interface S3Props {
  name: string;
  versioned?: boolean;
  encryption?: string;
  tags?: Record<string, string>;
}

export class S3Construct extends Construct {
  public readonly bucket: s3.Bucket;

  constructor(scope: Construct, id: string, props: S3Props) {
    super(scope, id);

    this.bucket = new s3.Bucket(this, props.name, {
      bucketName: props.name,
      versioned: props.versioned ?? false,
      encryption: this.getEncryption(props.encryption),
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    if (props.tags) {
      for (const [k, v] of Object.entries(props.tags)) {
        cdk.Tags.of(this.bucket).add(k, v);
      }
    }
  }

  private getEncryption(enc?: string): s3.BucketEncryption | undefined {
    switch (enc) {
      case 'S3_MANAGED': return s3.BucketEncryption.S3_MANAGED;
      case 'KMS_MANAGED': return s3.BucketEncryption.KMS_MANAGED;
      default: return undefined;
    }
  }
}
