---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea76f1e8ebdc4be337ec049dce904254a71329d035c2689966d4e5bfaca50d3d
title: Unix Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-unix-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-unix-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ff87d165c49a52b74475ebf05519bfdf16b3d70c97b1316dc889c14de5f21de
products:
  - Agentforce IT Service
---

# Unix Server

Represents an Unix Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Server.

## Configuration Item Type Definition

|||
|-|-|
|Name|Unix Server|
|Developer Name|`SD_UnSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Server](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-server.md)|
|Rule Name|Default rule for all Environmental Climate Monitors|
|Identifier(s)|MAC address|

## Attributes

### Host Id

-   **Type**: text
-   **Developer Name**: `SD_HoId`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The host id of the Unix Server.
-   **Required**: Optional

### Threads per Processor Core

-   **Type**: int
-   **Developer Name**: `SD_ThPePrC`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The threads per processor core of the Unix Server.
-   **Required**: Optional

### Zone Name

-   **Type**: text
-   **Developer Name**: `SD_ZoNa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The zone name of the Unix Server.
-   **Required**: Optional

