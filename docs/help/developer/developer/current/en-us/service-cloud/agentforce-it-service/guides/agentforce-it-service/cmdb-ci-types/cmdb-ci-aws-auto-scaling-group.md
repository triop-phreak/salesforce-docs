---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85720e022d14a26e83853aa9cda9763256602f67cf978c50666230ba7d84a2c4
title: AWS Auto Scaling Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-auto-scaling-group.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-auto-scaling-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e67513002dca10fd385497cc5cad229041c4c39ccfbde2c937ecb59a8c7de6c
products:
  - Agentforce IT Service
---

# AWS Auto Scaling Group

Represents an AWS Auto Scaling Group configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Auto Scaling Group|
|Developer Name|`SD_AwAuScG`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Websites|
|Identifier(s)|Website Url|

## Attributes

### Auto Scaling Group ARN

-   **Type**: text
-   **Developer Name**: `SD_AuScGrA`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The Amazon Resource Name (ARN) of the Auto Scaling Group.
-   **Required**: Optional

### Auto Scaling Group Name

-   **Type**: text
-   **Developer Name**: `SD_AuScGrN`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The name of the Auto Scaling Group.
-   **Required**: Optional

### Desired Capacity

-   **Type**: text
-   **Developer Name**: `SD_DeCa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The desired number of instances in the Auto Scaling Group.
-   **Required**: Optional

### Target Group ARN

-   **Type**: text
-   **Developer Name**: `SD_TaGrAr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The Amazon Resource Name (ARN) of the target group associated with the Auto Scaling Group.
-   **Required**: Optional

