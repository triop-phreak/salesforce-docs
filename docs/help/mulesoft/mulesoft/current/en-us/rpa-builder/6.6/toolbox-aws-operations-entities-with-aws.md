---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7752aa46fd4a550a62de86f3ac13e0943079730100809d51ebf5a5f323935e26
title: Entities With AWS
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-aws-operations-entities-with-aws.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-aws-operations-entities-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 05177fe22ec8420db378d1d06817733d56402473e49575f0e0bc57ef433db348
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

![50%](/mulesoft/current/en-us/rpa-builder/6.6/_images/entities-with-aws-wizard.png)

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

- [Credentials for AWS](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-aws-operations-credentials-for-aws)

- [Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)

- [Building JSONPath Expressions](https://docs.mulesoft.com/rpa-builder/6.6/building-jsonpath-expressions)
