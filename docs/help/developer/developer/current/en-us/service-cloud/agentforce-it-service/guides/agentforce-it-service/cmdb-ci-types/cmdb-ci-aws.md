---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f647bf75e51dcc8d675a439db2209bf3e66b8cb68f0a8bd2986c4a84fbc81537
title: AWS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6417f635ebee763546a21604560d2ccdb01247b5fff901624d6c6755902b248d
products:
  - Agentforce IT Service
---

# AWS

Represents an AWS configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Cloud Resource.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS|
|Developer Name|`SD_Awsxx`|
|Component|No|
|End User Compute/Unmetered|NA|
|Parent|[Cloud Resource](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-cloud-resource.md)|
|Rule Name|No identification rule is defined for this CI type.|
|Identifier(s)|NA|

## Attributes

### CIDR block

-   **Type**: text
-   **Developer Name**: `SD_CiBl`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The cidr block of the AWS.
-   **Required**: Optional

### Created Time

-   **Type**: date
-   **Developer Name**: `SD_CrTi`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The created time of the AWS.
-   **Required**: Optional

### Database Name

-   **Type**: text
-   **Developer Name**: `SD_DaNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The database name of the AWS.
-   **Required**: Optional

### Default

-   **Type**: boolean
-   **Developer Name**: `SD_De2`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: Indicates whether the configuration item is the default (true) or not (false).
-   **Required**: Optional

### Default

-   **Type**: boolean
-   **Developer Name**: `SD_De2`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: Indicates whether the configuration item is the default (true) or not (false).
-   **Required**: Optional

### Group Id

-   **Type**: text
-   **Developer Name**: `SD_GrId`
-   **Attribute Set**: [Security Group Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-security-group-details.md)
-   **Description**: The group id of the AWS.
-   **Required**: Optional

### Instance Type

-   **Type**: text
-   **Developer Name**: `SD_InTy`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The instance type of the AWS.
-   **Required**: Optional

### Key Name

-   **Type**: text
-   **Developer Name**: `SD_KeNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The key name of the AWS.
-   **Required**: Optional

### RAM Disk ID

-   **Type**: text
-   **Developer Name**: `SD_RaDiId`
-   **Attribute Set**: [Storage Disk Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-storage-disk-details.md)
-   **Description**: The ram disk id of the AWS.
-   **Required**: Optional

### Region

-   **Type**: text
-   **Developer Name**: `SD_Re`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The region of the AWS.
-   **Required**: Optional

### State

-   **Type**: text
-   **Developer Name**: `SD_St1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The state of the AWS.
-   **Required**: Optional

### Subnet ID

-   **Type**: text
-   **Developer Name**: `SD_SuId1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The subnet id of the AWS.
-   **Required**: Optional

### VPC ID

-   **Type**: text
-   **Developer Name**: `SD_VpId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The vpc id of the AWS.
-   **Required**: Optional

