---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e13bbf4d321189bc4d5bfce0748b15dbb5fadd24dc79b2c664e4ccefa3559bf
title: AWS Target Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-target-group.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-target-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 524e7700b1e1a9116abbaf911a5d8f53babc61aeaa8f1366f4da1ca48afdc45a
products:
  - Agentforce IT Service
---

# AWS Target Group

Represents an AWS Target Group configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Target Group|
|Developer Name|`SD_AwTaGr`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all IIS Websites|
|Identifier(s)|Server IP Address Website Name Host Name|

## Attributes

### Listener ARN

-   **Type**: text
-   **Developer Name**: `SD_LiAr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The listener arn of the AWS Target Group.
-   **Required**: Optional

### Load Balancer ARN

-   **Type**: text
-   **Developer Name**: `SD_LoBaAr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The load balancer arn of the AWS Target Group.
-   **Required**: Optional

### Protocol

-   **Type**: text
-   **Developer Name**: `SD_Pr1`
-   **Attribute Set**: [IIS Website Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-iis-website-details.md)
-   **Description**: The protocol of the AWS Target Group.
-   **Required**: Optional

### Target Group ARN

-   **Type**: text
-   **Developer Name**: `SD_TaGrAr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The target group arn of the AWS Target Group.
-   **Required**: Optional

### Target Group Name

-   **Type**: text
-   **Developer Name**: `SD_TaGrNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The target group name of the AWS Target Group.
-   **Required**: Optional

