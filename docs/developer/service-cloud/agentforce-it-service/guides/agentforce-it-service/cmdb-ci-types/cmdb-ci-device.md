---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f4086c85ee47b6580a4702a067e1f0fb7d1d01d23e6fa6041891f479e880271
title: Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-device.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-device.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b02409cf05fa0a0005630d81eb62a32f89cffeedf1fd8ff6c4dd39a85f44543c
products:
  - Agentforce IT Service
---

# Device

Represents a Device configuration item in the Configuration Management Database (CMDB).

## Configuration Item Type Definition

|||
|-|-|
|Name|Device|
|Developer Name|`SD_Devxx`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Base](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-base.md)|
|Rule Name|Default rule for all IIS Servers|
|Identifier(s)|Host Name|

## Attributes

### Cores per CPU

-   **Type**: text
-   **Developer Name**: `SD_CoPeCp`
-   **Attribute Set**: [System Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-system-information.md)
-   **Description**: The cores per cpu of the Device.
-   **Required**: Optional

### CPU Speed(GHz)

-   **Type**: double
-   **Developer Name**: `SD_CpSp`
-   **Attribute Set**: [System Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-system-information.md)
-   **Description**: The cpu speed(ghz) of the Device.
-   **Required**: Optional

### CPU Type

-   **Type**: text
-   **Developer Name**: `SD_CpTy`
-   **Attribute Set**: [System Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-system-information.md)
-   **Description**: The cpu type of the Device.
-   **Required**: Optional

### Device Caption

-   **Type**: text
-   **Developer Name**: `SD_DeCa1`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device caption of the Device.
-   **Required**: Optional

### Device Contact

-   **Type**: text
-   **Developer Name**: `SD_DeCo`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device contact of the Device.
-   **Required**: Optional

### Device Description

-   **Type**: text
-   **Developer Name**: `SD_DeDe`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device description of the Device.
-   **Required**: Optional

### Device ID

-   **Type**: text
-   **Developer Name**: `SD_DeId`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device id of the Device.
-   **Required**: Optional

### Device Location

-   **Type**: text
-   **Developer Name**: `SD_DeLo`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device location of the Device.
-   **Required**: Optional

### Device Manufacturer Name

-   **Type**: text
-   **Developer Name**: `SD_DeMaNa`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device manufacturer name of the Device.
-   **Required**: Optional

### Device Model Name

-   **Type**: text
-   **Developer Name**: `SD_DeMoNa`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device model name of the Device.
-   **Required**: Optional

### Device Name

-   **Type**: text
-   **Developer Name**: `SD_DeNa`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device name of the Device.
-   **Required**: Required

### Device Object ID

-   **Type**: text
-   **Developer Name**: `SD_DeObId`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device object id of the Device.
-   **Required**: Optional

### Device Serial Number

-   **Type**: text
-   **Developer Name**: `SD_DeSeNu`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device serial number of the Device.
-   **Required**: Optional

### Device Type

-   **Type**: text
-   **Developer Name**: `SD_DeTy`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The device type of the Device.
-   **Required**: Optional

### Device Uptime

-   **Type**: text
-   **Developer Name**: `SD_DeUp`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The device uptime of the Device.
-   **Required**: Optional

### Hardware Type

-   **Type**: text
-   **Developer Name**: `SD_HaTy`
-   **Attribute Set**: [Device Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-device-details.md)
-   **Description**: The hardware type of the Device.
-   **Required**: Optional

### Host Name

-   **Type**: text
-   **Developer Name**: `SD_HoNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The host name of the Device.
-   **Required**: Optional

### IMEI Number

-   **Type**: text
-   **Developer Name**: `SD_ImNu`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The imei number of the Device.
-   **Required**: Optional

### Local FQDN

-   **Type**: text
-   **Developer Name**: `SD_LoFq`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The local fqdn of the Device.
-   **Required**: Optional

### Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_Ma`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The manufacturer of the Device.
-   **Required**: Optional

### Model Number

-   **Type**: text
-   **Developer Name**: `SD_MoNu`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The model number of the Device.
-   **Required**: Optional

### Operating System

-   **Type**: text
-   **Developer Name**: `SD_OpSy`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The operating system of the Device.
-   **Required**: Optional

### OS Architecture

-   **Type**: text
-   **Developer Name**: `SD_OsAr`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os architecture of the Device.
-   **Required**: Optional

### OS Build Number

-   **Type**: text
-   **Developer Name**: `SD_OsBuNu`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os build number of the Device.
-   **Required**: Optional

### OS Kernel

-   **Type**: text
-   **Developer Name**: `SD_OsKe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os kernel of the Device.
-   **Required**: Optional

### Uptime

-   **Type**: text
-   **Developer Name**: `SD_Up`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The uptime of the Device.
-   **Required**: Optional

### UUID

-   **Type**: text
-   **Developer Name**: `SD_Uu`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The uuid of the Device.
-   **Required**: Optional

