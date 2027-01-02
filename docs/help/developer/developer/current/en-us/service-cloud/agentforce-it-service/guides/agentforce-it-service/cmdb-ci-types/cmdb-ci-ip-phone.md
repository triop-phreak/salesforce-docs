---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43c5a136fc9e272e948c9c1678a03f8f6c9db0258fe55a6a40b28d0ed720d99d
title: IP Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-ip-phone.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-ip-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbdfaed1a4315e63c9979e8a53f18fd83c5d817d0607e0b044ed5532c16f2329
products:
  - Agentforce IT Service
---

# IP Phone

Represents an IP Phone configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|IP Phone|
|Developer Name|`SD_IpPh`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-device.md)|
|Rule Name|Default rule for all AWS DocumentDB|
|Identifier(s)|Asset Name|

## Attributes

### Call Server

-   **Type**: text
-   **Developer Name**: `SD_CaSe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The call server of the IP Phone.
-   **Required**: Optional

### Configuration Server

-   **Type**: text
-   **Developer Name**: `SD_CoSe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The configuration server of the IP Phone.
-   **Required**: Optional

### DNS Domain

-   **Type**: text
-   **Developer Name**: `SD_DnDo`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The dns domain of the IP Phone.
-   **Required**: Optional

### Hardware Version

-   **Type**: text
-   **Developer Name**: `SD_HaVe1`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The hardware version of the IP Phone.
-   **Required**: Optional

### IPv4 Netmask

-   **Type**: text
-   **Developer Name**: `SD_IpNe`
-   **Attribute Set**: [IPv4 Address Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-ipv4-address-details.md)
-   **Description**: The ipv4 netmask of the IP Phone.
-   **Required**: Optional

### Network Interface Name

-   **Type**: text
-   **Developer Name**: `SD_NeInNa`
-   **Attribute Set**: [Network Interface Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-interface-details.md)
-   **Description**: The network interface name of the IP Phone.
-   **Required**: Required

### OS Local Date Time

-   **Type**: text
-   **Developer Name**: `SD_OsLoDaT`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os local date time of the IP Phone.
-   **Required**: Optional

### Public DNS Name

-   **Type**: text
-   **Developer Name**: `SD_PuDnNa`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The public dns name of the IP Phone.
-   **Required**: Optional

### Software Version

-   **Type**: text
-   **Developer Name**: `SD_SoVe`
-   **Attribute Set**: [Installed Software Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-installed-software-details.md)
-   **Description**: The software version of the IP Phone.
-   **Required**: Required

