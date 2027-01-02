---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 971531bafd86699c5c44e1e0b23edb9886622a76a0c25d238f6153c555b6a5f7
title: Citrix Netscaler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-citrix-netscaler.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-citrix-netscaler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a86158d9286e86631b3ab0e97113558c69e603e66b9261dc0f3b71201729fd0
products:
  - Agentforce IT Service
---

# Citrix Netscaler

Represents a Citrix Netscaler configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Citrix Netscaler|
|Developer Name|`SD_CiNe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all Network Convergence Systems|
|Identifier(s)|MAC address|

## Attributes

### DNS Domain

-   **Type**: text
-   **Developer Name**: `SD_DnDo`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The dns domain of the Citrix Netscaler.
-   **Required**: Optional

### Hardware Version

-   **Type**: text
-   **Developer Name**: `SD_HaVe1`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The hardware version of the Citrix Netscaler.
-   **Required**: Optional

### IPv4 Netmask

-   **Type**: text
-   **Developer Name**: `SD_IpNe`
-   **Attribute Set**: [IPv4 Address Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-ipv4-address-details.md)
-   **Description**: The ipv4 netmask of the Citrix Netscaler.
-   **Required**: Optional

### Network Interface Name

-   **Type**: text
-   **Developer Name**: `SD_NeInNa`
-   **Attribute Set**: [Network Interface Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-interface-details.md)
-   **Description**: The network interface name of the Citrix Netscaler.
-   **Required**: Optional

### OS Local Date Time

-   **Type**: text
-   **Developer Name**: `SD_OsLoDaT`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os local date time of the Citrix Netscaler.
-   **Required**: Optional

### Public DNS Name

-   **Type**: text
-   **Developer Name**: `SD_PuDnNa`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The public dns name of the Citrix Netscaler.
-   **Required**: Optional

### Software Version

-   **Type**: text
-   **Developer Name**: `SD_SoVe`
-   **Attribute Set**: [Installed Software Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-installed-software-details.md)
-   **Description**: The software version of the Citrix Netscaler.
-   **Required**: Optional

