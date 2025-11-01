import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import { Nextjs } from "cdk-nextjs-standalone";

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const nextjs = new Nextjs(this, "Nextjs", {
      nextjsPath: "../www",
      skipBuild: true,
    });

    new cdk.CfnOutput(this, "NextjsUrl", {
      value: nextjs.url,
    });
  }
}
