---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bca7a8be7322c3d456132029aa7820218004a4808c903963e930c961ec542468
title: Serial Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-serial-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-serial-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12fe773275e4567bff15713ecd42187d6b75b352ddb338989953441e98a73a0d
products:
  - Agentforce IT Service
---

# Serial Server

Represents a Serial Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Serial Server|
|Developer Name|`SD_SeSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all Switch Controllers|
|Identifier(s)|MAC address|

## Attributes

### Post Version

-   **Type**: text
-   **Developer Name**: `SD_PoVe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The post version of the Serial Server.
-   **Required**: Optional

### Software Revision

-   **Type**: text
-   **Developer Name**: `SD_SoRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The software revision of the Serial Server.
-   **Required**: Optional

