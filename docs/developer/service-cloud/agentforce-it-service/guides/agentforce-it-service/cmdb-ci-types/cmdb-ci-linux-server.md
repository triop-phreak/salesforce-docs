---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18fceeec0b3fa009faec6c07467fcefa7fe6c28850a6d498fc94e1f8b3a06bf3
title: Linux Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-linux-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-linux-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43c2ee508707afc02f39d620dbab5c354ec85c60a602e1dd5890ac4d1bb737b1
products:
  - Agentforce IT Service
---

# Linux Server

Represents a Linux Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Server.

## Configuration Item Type Definition

|||
|-|-|
|Name|Linux Server|
|Developer Name|`SD_LiSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Server](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-server.md)|
|Rule Name|Default rule for all Wireless Controllers|
|Identifier(s)|MAC address|

## Attributes

### Host Id

-   **Type**: text
-   **Developer Name**: `SD_HoId`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The host id of the Linux Server.
-   **Required**: Optional

### Threads per Processor Core

-   **Type**: int
-   **Developer Name**: `SD_ThPePrC`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The threads per processor core of the Linux Server.
-   **Required**: Optional

### Zone Name

-   **Type**: text
-   **Developer Name**: `SD_ZoNa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The zone name of the Linux Server.
-   **Required**: Optional

