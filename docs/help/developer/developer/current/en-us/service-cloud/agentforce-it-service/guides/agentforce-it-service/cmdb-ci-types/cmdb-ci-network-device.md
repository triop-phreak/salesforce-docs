---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32557618a79fa90b59cec0ca992ff6cfc414b25330876e12191cb5ad2c16054c
title: Network Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-network-device.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 706f81dc379c608dcb2a0ba3761d487241306c48afbe76d89b52c85714a76097
products:
  - Agentforce IT Service
---

# Network Device

Represents a Network Device configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Network Device|
|Developer Name|`SD_NeDe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-device.md)|
|Rule Name|Default rule for all Windows Clusters|
|Identifier(s)|Local FQDN|

## Attributes

### Boot Version

-   **Type**: text
-   **Developer Name**: `SD_BoVe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The boot version of the Network Device.
-   **Required**: Optional

### Firmware Revision

-   **Type**: text
-   **Developer Name**: `SD_FiRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The firmware revision of the Network Device.
-   **Required**: Optional

### Hardware Revision

-   **Type**: text
-   **Developer Name**: `SD_HaRe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The hardware revision of the Network Device.
-   **Required**: Optional

### System Object ID

-   **Type**: text
-   **Developer Name**: `SD_SyObId`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The system object id of the Network Device.
-   **Required**: Optional

