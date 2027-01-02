---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fd00d59d8ca029404612e98c03b95ae9021f0bc5e4b28671f5caf1b5660ea8f3
title: Credentials for AWS
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-aws-operations-credentials-for-aws.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-credentials-for-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f8ca1040979673d1ae43a5824b22135c4761dc6451b52d7337d3ca15f657422
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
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

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/credentials-with-aws-wizard.png)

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
