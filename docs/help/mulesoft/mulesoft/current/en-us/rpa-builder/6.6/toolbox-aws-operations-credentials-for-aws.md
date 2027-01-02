---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e8124c3b8a5e9272819449018626e3c5e24ede8388a2c479bfbf5e11f8580200
title: Credentials for AWS
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-aws-operations-credentials-for-aws.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-aws-operations-credentials-for-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e0189b6ce6f7d3fdac5a374ebe51f96ab59d6c092a031c85206f552f87001233
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Credentials for AWS

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Credentials for AWS action step enables you to set up your AWS credentials one time and then
reference them in any other AWS action step that requires them.

## Inbound Variables

- **Client Id**

- **Client Secret**

- **Session Token**

- **Use Session Token**

- **Region Endpoint**

## Outbound Variables

- **AwsCredentials**

## Wizard

![50%](/mulesoft/current/en-us/rpa-builder/6.6/_images/credentials-with-aws-wizard.png)

- **Client ID**

  The client ID used to authenticate against AWS.

- **Client Secret**

  The client secret used to authenticate against AWS.

- **Region Endpoint**

  The AWS region endpoint Code to connect to, for example: `us-east-1`.

  See [AWS service endpoints](https://docs.aws.amazon.com/general/latest/gr/rande.html) for a list
  of available AWS region endpoints.

- **Use session token to authenticate**

  Select this option to specify the AWS session token to use if you are connecting to AWS resources
  using temporary credentials that require a session token.

  - **Session Token**

    The session token to use for authentication when **Use session token to authenticate** is
    selected.

## See Also

- [AWS: Configuration Basics](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html)

- [AWS: Using temporary credentials with AWS resources](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html)
