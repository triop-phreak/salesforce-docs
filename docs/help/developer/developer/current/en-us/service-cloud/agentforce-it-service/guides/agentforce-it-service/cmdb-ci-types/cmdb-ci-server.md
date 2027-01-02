---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b56d807eea3b6c95c16a51d2713ab575ba1e1da54471810c4ca83eb0c3ba6d
title: Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef9e91601ddadb206c83960fb8d613a264d646be9238f965c4781708ee40d09a
products:
  - Agentforce IT Service
---

# Server

Represents a Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Compute.

## Configuration Item Type Definition

|||
|-|-|
|Name|Server|
|Developer Name|`SD_Serxx1`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Compute](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-compute.md)|
|Rule Name|Default rule for all AWS Auto Scaling Groups|
|Identifier(s)|Auto Scaling Group ARN|

## Attributes

### Cores per Processor

-   **Type**: int
-   **Developer Name**: `SD_CoPePr`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The cores per processor of the Server.
-   **Required**: Optional

### CPU Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_CpMa`
-   **Attribute Set**: [System Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-system-information.md)
-   **Description**: The cpu manufacturer of the Server.
-   **Required**: Optional

### Domain

-   **Type**: text
-   **Developer Name**: `SD_Do`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The domain of the Server.
-   **Required**: Optional

### FPU Type

-   **Type**: text
-   **Developer Name**: `SD_FpTy`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The fpu type of the Server.
-   **Required**: Optional

### Logged In At

-   **Type**: date
-   **Developer Name**: `SD_LoInAt`
-   **Attribute Set**: [Last Logged In Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md)
-   **Description**: The logged in at of the Server.
-   **Required**: Optional

### Logged In By

-   **Type**: text
-   **Developer Name**: `SD_LoInBy`
-   **Attribute Set**: [Last Logged In Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md)
-   **Description**: The logged in by of the Server.
-   **Required**: Optional

### Server Port

-   **Type**: text
-   **Developer Name**: `SD_SePo`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The server port of the Server.
-   **Required**: Optional

