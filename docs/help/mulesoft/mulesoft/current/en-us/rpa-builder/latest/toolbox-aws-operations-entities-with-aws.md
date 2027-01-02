---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a452487a8f30fe8cbd58e869b7c6fe5da22051db3abdd372263c195aa2dd27f
title: Entities With AWS
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-aws-operations-entities-with-aws.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-entities-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1c838aa0601a136fed4c0eb8615eddc003327ae2f47a3234dd083a6c5431d2a9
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

# Entities With AWS

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Entities with AWS action step enables you to use Amazon Comprehend to inspect text for named
entities and return information about them.

## Inbound Variables

- **Text**

  The ext to analyze and extract entities from.

- **Json Path**

  Json Path Expression to filter the Normalized Json outbound result.

- **AWS Credentials**

  Or, if **Use custom settings** is activated in the wizard:

  - **Client Id**

  - **Client Secret**

  - **Session Token**

  - **Use Session Token**

  - **Region Endpoint**

## Outbound Variables

- **Normalized Json**

  The parsed result based on the normalized result and defined Json path.

- **Raw Json**

  The complete AWS response.

## Wizard

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/entities-with-aws-wizard.png)

- **Authentication Settings**

  The AWS credentials to use for authentication

  - **Pin credentials**

    Use this option to reference an existing **Credentials for AWS** configuration.

  - **Use custom settings**

    Use this option to manually specify an AWS **Cliend ID**, **Client Secret**, **Region
    Endpoint**, and **Session Token** for this action step.

- **Response settings**

  - **JsonPath Expression**

    The Json path to the property of the response object.

- **Text**

  The text to analyze.

- **Language**

  The language of the source text to analyze.

## See Also

- [Credentials for AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-credentials-for-aws)

- [Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)

- [Building JSONPath Expressions](https://docs.mulesoft.com/rpa-builder/latest/building-jsonpath-expressions)
