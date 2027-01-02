---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bc3530c0da80f3f3670ba7d9f46fa6b21ec8dc2bf391247fa9d9d5b1564ec61
title: AWS Internet Gateway
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-internet-gateway.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-internet-gateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d1127a870fe9b183bd260b115c8dfe259d484950fface655d6b78695c80a99d
products:
  - Agentforce IT Service
---

# AWS Internet Gateway

Represents an AWS Internet Gateway configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Internet Gateway|
|Developer Name|`SD_AwInGa`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Gateways|
|Identifier(s)|MAC address|

## Attributes

### Internet Gateway Id

-   **Type**: text
-   **Developer Name**: `SD_InGaId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The internet gateway id of the AWS Internet Gateway.
-   **Required**: Optional

