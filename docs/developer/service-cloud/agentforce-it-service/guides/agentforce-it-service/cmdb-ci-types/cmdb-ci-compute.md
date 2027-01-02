---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91c9b81d22fc36dc0a1e6339599f9e9a7fa7f2d68ea3fccc15a5bbd608cdab93
title: Compute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-compute.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-compute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 245fdd8724bbf668ecd2723cdec30ca9e4da35226bbc9c45c70367bcc64e0586
products:
  - Agentforce IT Service
---

# Compute

Represents a Compute configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Compute|
|Developer Name|`SD_Comxx1`|
|Component|No|
|End User Compute/Unmetered|Yes|
|Parent|[Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-device.md)|
|Rule Name|Default rule for all HyperV|
|Identifier(s)|Virtual IP Address|

## Attributes

### Available Memory(GB)

-   **Type**: double
-   **Developer Name**: `SD_AvMe`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The available memory(gb) of the Compute.
-   **Required**: Optional

### BIOS Build Number

-   **Type**: text
-   **Developer Name**: `SD_BiBuNu`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The bios build number of the Compute.
-   **Required**: Optional

### BIOS Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_BiMa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The bios manufacturer of the Compute.
-   **Required**: Optional

### BIOS Serial Number

-   **Type**: text
-   **Developer Name**: `SD_BiSeNu`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The bios serial number of the Compute.
-   **Required**: Optional

### Cores per Processor

-   **Type**: int
-   **Developer Name**: `SD_CoPePr`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The cores per processor of the Compute.
-   **Required**: Optional

### CPU Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_CpMa`
-   **Attribute Set**: [System Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-system-information.md)
-   **Description**: The cpu manufacturer of the Compute.
-   **Required**: Optional

### DNS Host Name

-   **Type**: text
-   **Developer Name**: `SD_DnHoNa`
-   **Attribute Set**: [Network Adapter Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-adapter-details.md)
-   **Description**: The dns host name of the Compute.
-   **Required**: Optional

### Domain

-   **Type**: text
-   **Developer Name**: `SD_Do`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The domain of the Compute.
-   **Required**: Optional

### FPU Type

-   **Type**: text
-   **Developer Name**: `SD_FpTy`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The fpu type of the Compute.
-   **Required**: Optional

### Hardware Model

-   **Type**: text
-   **Developer Name**: `SD_HaMo`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The hardware model of the Compute.
-   **Required**: Optional

### Hardware Vendor

-   **Type**: text
-   **Developer Name**: `SD_HaVe`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The hardware vendor of the Compute.
-   **Required**: Optional

### Host Id

-   **Type**: text
-   **Developer Name**: `SD_HoId`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The host id of the Compute.
-   **Required**: Optional

### Logged In At

-   **Type**: date
-   **Developer Name**: `SD_LoInAt`
-   **Attribute Set**: [Last Logged In Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md)
-   **Description**: The logged in at of the Compute.
-   **Required**: Optional

### Logged In By

-   **Type**: text
-   **Developer Name**: `SD_LoInBy`
-   **Attribute Set**: [Last Logged In Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md)
-   **Description**: The logged in by of the Compute.
-   **Required**: Optional

### Memory(GB)

-   **Type**: double
-   **Developer Name**: `SD_Me`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The memory(gb) of the Compute.
-   **Required**: Optional

### Number of Processors

-   **Type**: int
-   **Developer Name**: `SD_NuOfPr`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The number of processors of the Compute.
-   **Required**: Optional

### OS Caption

-   **Type**: text
-   **Developer Name**: `SD_OsCa`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os caption of the Compute.
-   **Required**: Optional

### OS Current Time Zone

-   **Type**: text
-   **Developer Name**: `SD_OsCuTiZ`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os current time zone of the Compute.
-   **Required**: Optional

### OS Description

-   **Type**: text
-   **Developer Name**: `SD_OsDe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os description of the Compute.
-   **Required**: Optional

### OS Domain

-   **Type**: text
-   **Developer Name**: `SD_OsDo`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os domain of the Compute.
-   **Required**: Optional

### OS Edition

-   **Type**: text
-   **Developer Name**: `SD_OsEd`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os edition of the Compute.
-   **Required**: Optional

### OS Install Date

-   **Type**: text
-   **Developer Name**: `SD_OsInDa`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os install date of the Compute.
-   **Required**: Optional

### OS Local Date Time

-   **Type**: text
-   **Developer Name**: `SD_OsLoDaT`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os local date time of the Compute.
-   **Required**: Optional

### OS Major Version

-   **Type**: text
-   **Developer Name**: `SD_OsMaVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os major version of the Compute.
-   **Required**: Optional

### OS Minor Version

-   **Type**: text
-   **Developer Name**: `SD_OsMiVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os minor version of the Compute.
-   **Required**: Optional

### OS Number Of Licensed Users

-   **Type**: text
-   **Developer Name**: `SD_OsNuOfL`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os number of licensed users of the Compute.
-   **Required**: Optional

### OS Platform ID

-   **Type**: text
-   **Developer Name**: `SD_OsPlId`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os platform id of the Compute.
-   **Required**: Optional

### OS Product Key

-   **Type**: text
-   **Developer Name**: `SD_OsPrKe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os product key of the Compute.
-   **Required**: Optional

### OS Serial Number

-   **Type**: text
-   **Developer Name**: `SD_OsSeNu`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os serial number of the Compute.
-   **Required**: Optional

### OS Service Pack Major Version

-   **Type**: text
-   **Developer Name**: `SD_OsSePaM`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os service pack major version of the Compute.
-   **Required**: Optional

### OS Service Pack Minor Version

-   **Type**: text
-   **Developer Name**: `SD_OsSePa1`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os service pack minor version of the Compute.
-   **Required**: Optional

### OS Signature

-   **Type**: text
-   **Developer Name**: `SD_OsSi`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os signature of the Compute.
-   **Required**: Optional

### OS System Directory

-   **Type**: text
-   **Developer Name**: `SD_OsSyDi`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os system directory of the Compute.
-   **Required**: Optional

### OS Type

-   **Type**: text
-   **Developer Name**: `SD_OsTy`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os type of the Compute.
-   **Required**: Optional

### OS Vendor

-   **Type**: text
-   **Developer Name**: `SD_OsVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os vendor of the Compute.
-   **Required**: Optional

### Platform

-   **Type**: text
-   **Developer Name**: `SD_Pl`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The platform of the Compute.
-   **Required**: Optional

### Processor Architecture

-   **Type**: text
-   **Developer Name**: `SD_PrAr`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor architecture of the Compute.
-   **Required**: Optional

### Processor Device ID

-   **Type**: text
-   **Developer Name**: `SD_PrDeId`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor device id of the Compute.
-   **Required**: Optional

### Processor ID

-   **Type**: text
-   **Developer Name**: `SD_PrId`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor id of the Compute.
-   **Required**: Optional

### Processor Type

-   **Type**: text
-   **Developer Name**: `SD_PrTy`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The processor type of the Compute.
-   **Required**: Optional

### Threads per Processor Core

-   **Type**: int
-   **Developer Name**: `SD_ThPePrC`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The threads per processor core of the Compute.
-   **Required**: Optional

### Virtual IP Addresses

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The virtual ip addresses of the Compute.
-   **Required**: Optional

### Win Server OS UserName

-   **Type**: text
-   **Developer Name**: `SD_WiSeOsU`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The win server os username of the Compute.
-   **Required**: Optional

