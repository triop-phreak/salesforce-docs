---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 968cb738b18b747acf2e4a0b84698b54c96ae58bf6d02fc17ac75ff32aece0bb
title: AWS ECR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-ecr.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-ecr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97dea51b8e7b890e1b9c2adfc69d53ad671f48c8b7cc313855ef8a945f832ef8
products:
  - Agentforce IT Service
---

# AWS ECR

Represents an AWS ECR configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS ECR|
|Developer Name|`SD_AwEc`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Packet Brokers|
|Identifier(s)|MAC address|

## Attributes

### Subscription Id

-   **Type**: text
-   **Developer Name**: `SD_SuId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The subscription id of the AWS ECR.
-   **Required**: Optional

