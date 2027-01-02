---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a308d68b85eb2d1d08aac92d7cd40aaf3cdc8c718a350097455c1e25cad7c41f
title: Terminal Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-terminal-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-terminal-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e35a073602d050f218f25738f10319bb32bd066a059bed7cf39a89a4a8e24fc
products:
  - Agentforce IT Service
---

# Terminal Server

Represents a Terminal Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Terminal Server|
|Developer Name|`SD_TeSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all Console Switches|
|Identifier(s)|MAC address|

## Attributes

### Post Version

-   **Type**: text
-   **Developer Name**: `SD_PoVe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The post version of the Terminal Server.
-   **Required**: Optional

### Software Revision

-   **Type**: text
-   **Developer Name**: `SD_SoRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The software revision of the Terminal Server.
-   **Required**: Optional

