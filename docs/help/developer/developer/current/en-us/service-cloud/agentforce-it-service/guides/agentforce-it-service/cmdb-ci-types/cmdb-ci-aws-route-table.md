---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 768624902dd8747e6b1b3872f0cbb328542d318601588fde2e14a5b76594597c
title: AWS Route Table
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-route-table.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-route-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cac3c2cdcc9e035db6fb95d1578f142249d369912db1f92d72e251799dbd90f
products:
  - Agentforce IT Service
---

# AWS Route Table

Represents an AWS Route Table configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Route Table|
|Developer Name|`SD_AwRoTa`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all WAN Accelerators|
|Identifier(s)|MAC address|

## Attributes

### Route Table Id

-   **Type**: text
-   **Developer Name**: `SD_RoTaId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The route table id of the AWS Route Table.
-   **Required**: Optional

