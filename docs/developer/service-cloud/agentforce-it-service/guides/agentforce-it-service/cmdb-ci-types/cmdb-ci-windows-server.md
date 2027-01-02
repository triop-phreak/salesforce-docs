---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85d2574b085deefdd35f546e916bd551761ce9c65147f0e9907a5c95bf40c09a
title: Windows Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-windows-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-windows-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dad8b536a7b0ad0ec4b90e42747343e058b0117706d501e20376f1cc39a6b5b
products:
  - Agentforce IT Service
---

# Windows Server

Represents a Windows Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Server.

## Configuration Item Type Definition

|||
|-|-|
|Name|Windows Server|
|Developer Name|`SD_WiSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Server](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-server.md)|
|Rule Name|Default rule for all Environment Controls|
|Identifier(s)|MAC address|

## Attributes

### Available Memory(GB)

-   **Type**: double
-   **Developer Name**: `SD_AvMe`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The available memory(gb) of the Windows Server.
-   **Required**: Optional

### BIOS Build Number

-   **Type**: text
-   **Developer Name**: `SD_BiBuNu`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The bios build number of the Windows Server.
-   **Required**: Optional

### BIOS Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_BiMa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The bios manufacturer of the Windows Server.
-   **Required**: Optional

### BIOS Serial Number

-   **Type**: text
-   **Developer Name**: `SD_BiSeNu`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The bios serial number of the Windows Server.
-   **Required**: Optional

### DNS Host Name

-   **Type**: text
-   **Developer Name**: `SD_DnHoNa`
-   **Attribute Set**: [Network Adapter Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-adapter-details.md)
-   **Description**: The dns host name of the Windows Server.
-   **Required**: Optional

### Hardware Model

-   **Type**: text
-   **Developer Name**: `SD_HaMo`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The hardware model of the Windows Server.
-   **Required**: Optional

### Hardware Vendor

-   **Type**: text
-   **Developer Name**: `SD_HaVe`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The hardware vendor of the Windows Server.
-   **Required**: Optional

### Memory(GB)

-   **Type**: double
-   **Developer Name**: `SD_Me`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The memory(gb) of the Windows Server.
-   **Required**: Optional

### OS Caption

-   **Type**: text
-   **Developer Name**: `SD_OsCa`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os caption of the Windows Server.
-   **Required**: Optional

### OS Current Time Zone

-   **Type**: text
-   **Developer Name**: `SD_OsCuTiZ`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os current time zone of the Windows Server.
-   **Required**: Optional

### OS Description

-   **Type**: text
-   **Developer Name**: `SD_OsDe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os description of the Windows Server.
-   **Required**: Optional

### OS Edition

-   **Type**: text
-   **Developer Name**: `SD_OsEd`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os edition of the Windows Server.
-   **Required**: Optional

### OS Install Date

-   **Type**: text
-   **Developer Name**: `SD_OsInDa`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os install date of the Windows Server.
-   **Required**: Optional

### OS Local Date Time

-   **Type**: text
-   **Developer Name**: `SD_OsLoDaT`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os local date time of the Windows Server.
-   **Required**: Optional

### OS Major Version

-   **Type**: text
-   **Developer Name**: `SD_OsMaVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os major version of the Windows Server.
-   **Required**: Optional

### OS Minor Version

-   **Type**: text
-   **Developer Name**: `SD_OsMiVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os minor version of the Windows Server.
-   **Required**: Optional

### OS Number Of Licensed Users

-   **Type**: text
-   **Developer Name**: `SD_OsNuOfL`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os number of licensed users of the Windows Server.
-   **Required**: Optional

### OS Platform ID

-   **Type**: text
-   **Developer Name**: `SD_OsPlId`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os platform id of the Windows Server.
-   **Required**: Optional

### OS Product Key

-   **Type**: text
-   **Developer Name**: `SD_OsPrKe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os product key of the Windows Server.
-   **Required**: Optional

### OS Serial Number

-   **Type**: text
-   **Developer Name**: `SD_OsSeNu`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os serial number of the Windows Server.
-   **Required**: Optional

### OS Service Pack Major Version

-   **Type**: text
-   **Developer Name**: `SD_OsSePaM`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os service pack major version of the Windows Server.
-   **Required**: Optional

### OS Service Pack Minor Version

-   **Type**: text
-   **Developer Name**: `SD_OsSePa1`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os service pack minor version of the Windows Server.
-   **Required**: Optional

### OS Signature

-   **Type**: text
-   **Developer Name**: `SD_OsSi`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os signature of the Windows Server.
-   **Required**: Optional

### OS System Directory

-   **Type**: text
-   **Developer Name**: `SD_OsSyDi`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os system directory of the Windows Server.
-   **Required**: Optional

### OS Type

-   **Type**: text
-   **Developer Name**: `SD_OsTy`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os type of the Windows Server.
-   **Required**: Optional

### OS Vendor

-   **Type**: text
-   **Developer Name**: `SD_OsVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os vendor of the Windows Server.
-   **Required**: Optional

### Processor Architecture

-   **Type**: text
-   **Developer Name**: `SD_PrAr`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor architecture of the Windows Server.
-   **Required**: Optional

### Processor Device ID

-   **Type**: text
-   **Developer Name**: `SD_PrDeId`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor device id of the Windows Server.
-   **Required**: Optional

### Processor ID

-   **Type**: text
-   **Developer Name**: `SD_PrId`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor id of the Windows Server.
-   **Required**: Optional

### Processor Type

-   **Type**: text
-   **Developer Name**: `SD_PrTy`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor type of the Windows Server.
-   **Required**: Optional

### Virtual IP Addresses

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The virtual ip addresses of the Windows Server.
-   **Required**: Optional

### Win Server OS UserName

-   **Type**: text
-   **Developer Name**: `SD_WiSeOsU`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The win server os username of the Windows Server.
-   **Required**: Optional

