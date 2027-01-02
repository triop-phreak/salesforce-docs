---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5e150384c4c2b4dec2b3a90d8894a4bcfa426afb045663f2393ecd4a96afa34
title: AWS Snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-aws-snapshot.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws-snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc00d09b61c1ea1e09ec8c9caa56b43eeeae5cae29c92d3a2d4100a48f368f8d
products:
  - Agentforce IT Service
---

# AWS Snapshot

Represents an AWS Snapshot configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of AWS.

## Configuration Item Type Definition

|||
|-|-|
|Name|AWS Snapshot|
|Developer Name|`SD_AwSn`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[AWS](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-aws.md)|
|Rule Name|Default rule for all Cisco Telepresences|
|Identifier(s)|MAC address|

## Attributes

### Owner Id

-   **Type**: text
-   **Developer Name**: `SD_OwId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The owner id of the AWS Snapshot.
-   **Required**: Optional

### Progress

-   **Type**: text
-   **Developer Name**: `SD_Pr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The progress of the AWS Snapshot.
-   **Required**: Optional

### Snapshot Id

-   **Type**: text
-   **Developer Name**: `SD_SnId`
-   **Attribute Set**: [Snapshot Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-snapshot-details.md)
-   **Description**: The snapshot id of the AWS Snapshot.
-   **Required**: Optional

### Start Time

-   **Type**: date
-   **Developer Name**: `SD_StTi`
-   **Attribute Set**: [Snapshot Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-snapshot-details.md)
-   **Description**: The start time of the AWS Snapshot.
-   **Required**: Optional

### Volume Id

-   **Type**: text
-   **Developer Name**: `SD_VoId`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume id of the AWS Snapshot.
-   **Required**: Optional

### Volume Size

-   **Type**: text
-   **Developer Name**: `SD_VoSi`
-   **Attribute Set**: [Volume Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-volume-details.md)
-   **Description**: The volume size of the AWS Snapshot.
-   **Required**: Optional

