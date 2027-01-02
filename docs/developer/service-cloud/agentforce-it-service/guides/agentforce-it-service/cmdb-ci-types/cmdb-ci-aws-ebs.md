---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83baf9acbb4b8ab680747d4ce89024af89d1b82366b6fe8d8581c541009ffb91
title: AWS EBS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-ebs.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-ebs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1d2ad6eb4ff7874233458bfb7ca4b55165d030eac3aecd5ece346541250720f
products:
  - Agentforce IT Service
---

# AWS EBS

Represents an AWS EBS configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS EBS|
|Developer Name|`SD_AwEb`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Cooling Systems|
|Identifier(s)|MAC address|

## Attributes

### Instance Id

-   **Type**: text
-   **Developer Name**: `SD_InId1`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance id of the AWS EBS.
-   **Required**: Optional

### Snapshot Id

-   **Type**: text
-   **Developer Name**: `SD_SnId`
-   **Attribute Set**: [Snapshot Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-snapshot-details.md)
-   **Description**: The snapshot id of the AWS EBS.
-   **Required**: Optional

### Volume Id

-   **Type**: text
-   **Developer Name**: `SD_VoId`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume id of the AWS EBS.
-   **Required**: Optional

### Volume IOPs

-   **Type**: text
-   **Developer Name**: `SD_VoIo`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume iops of the AWS EBS.
-   **Required**: Optional

### Volume Size

-   **Type**: text
-   **Developer Name**: `SD_VoSi`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume size of the AWS EBS.
-   **Required**: Optional

### Volume Type

-   **Type**: text
-   **Developer Name**: `SD_VoTy`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume type of the AWS EBS.
-   **Required**: Optional

### Zone Name

-   **Type**: text
-   **Developer Name**: `SD_ZoNa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The zone name of the AWS EBS.
-   **Required**: Optional

