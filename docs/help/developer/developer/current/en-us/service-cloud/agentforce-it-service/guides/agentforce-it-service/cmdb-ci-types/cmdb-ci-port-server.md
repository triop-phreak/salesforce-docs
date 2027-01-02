---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19cbe1c49c0ec892864da73c9fd7e3c325dfe50480c9466b188e682c1c3f09b5
title: Port Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-port-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-port-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30bf44d6a14f2bdda152cf7f4625c41c897b14e6709228fac0bb1b6e14ef4fc1
products:
  - Agentforce IT Service
---

# Port Server

Represents a Port Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Port Server|
|Developer Name|`SD_PoSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all VoWiFi Handsets|
|Identifier(s)|MAC address|

## Attributes

### Post Version

-   **Type**: text
-   **Developer Name**: `SD_PoVe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The post version of the Port Server.
-   **Required**: Optional

### Software Revision

-   **Type**: text
-   **Developer Name**: `SD_SoRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The software revision of the Port Server.
-   **Required**: Optional

