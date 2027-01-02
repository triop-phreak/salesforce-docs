---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f5efd8a0c8e436ed43924458f76ea48caf62f206420b3ea6bb6b32d286672d
title: Switch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-switch.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-switch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc98833ad9f4b1448497fccf927ecd0d5c44f45654936ea344c5cdaa9e8fcdab
products:
  - Agentforce IT Service
---

# Switch

Represents a Switch configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Switch|
|Developer Name|`SD_Swixx`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all Softwares|
|Identifier(s)|Asset Name Major Minor|

## Attributes

### Chassis Cluster IP Address

-   **Type**: text
-   **Developer Name**: `SD_ChClIpA`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The chassis cluster ip address of the Switch.
-   **Required**: Optional

### Software Revision

-   **Type**: text
-   **Developer Name**: `SD_SoRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The software revision of the Switch.
-   **Required**: Optional

