---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d67431d172ea40fe2cc23ae79784d2acc21329538ec7c03c023b453978a95cd4
title: Base
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-base.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-base.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dff18d20fabe3d700df70c60a796683a00de3cef698ac4153975f5143e2b59a2
products:
  - Agentforce IT Service
---

# Base

Represents a Base configuration item in the Configuration Management Database (CMDB).

## Configuration Item Type Definition

|||
|-|-|
|Name|Base|
|Developer Name|`SD_Basxx`|
|Component|No|
|Parent| |
|Rule Name|No identification rule is defined for this CI type.|
|End User Compute/Unmetered|No|

## Attributes

### Active

-   **Type**: boolean
-   **Developer Name**: `SD_Ac1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: Indicates whether the configuration item is active (true) or not (false).
-   **Required**: Optional

### Approval State

-   **Type**: text
-   **Developer Name**: `SD_ApSt`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The approval state of the Base. Possible values are `Approved`, `Awaiting Approval`, or `Rejected`.
-   **Required**: Optional

### Asset ID

-   **Type**: text
-   **Developer Name**: `SD_AsId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The asset id of the Base.
-   **Required**: Optional

### Asset Name

-   **Type**: text
-   **Developer Name**: `SD_AsNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The asset name of the Base.
-   **Required**: Required

### Build Version

-   **Type**: text
-   **Developer Name**: `SD_BuVe`
-   **Attribute Set**: [Software Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-software-instance-details.md)
-   **Description**: The build version of the Base.
-   **Required**: Optional

### Business Criticality

-   **Type**: text
-   **Developer Name**: `SD_BuCr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The business criticality of the Base. Possible values are `High`, `Low`, or `Medium`.
-   **Required**: Optional

### CI Location

-   **Type**: text
-   **Developer Name**: `SD_CiLo`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The ci location of the Base.
-   **Required**: Optional

### CI Owner

-   **Type**: text
-   **Developer Name**: `SD_CiOw`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The ci owner of the Base.
-   **Required**: Optional

### CI Owner Group

-   **Type**: text
-   **Developer Name**: `SD_CiOwGr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The ci owner group of the Base.
-   **Required**: Optional

### Company

-   **Type**: text
-   **Developer Name**: `SD_Co`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The company of the Base.
-   **Required**: Optional

### Condition

-   **Type**: text
-   **Developer Name**: `SD_Co2`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The condition of the Base. Possible values are `At Risk`, `Critical`, or `Normal`.
-   **Required**: Optional

### Contracts

-   **Type**: text
-   **Developer Name**: `SD_Co1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The contracts of the Base.
-   **Required**: Optional

### Description

-   **Type**: text
-   **Developer Name**: `SD_De`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The description of the Base.
-   **Required**: Optional

### Display Version

-   **Type**: text
-   **Developer Name**: `SD_DiVe`
-   **Attribute Set**: [Software Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-software-instance-details.md)
-   **Description**: The display version of the Base.
-   **Required**: Optional

### Host Name

-   **Type**: text
-   **Developer Name**: `SD_HoNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The host name of the Base.
-   **Required**: Optional

### Intune Device Id

-   **Type**: text
-   **Developer Name**: `SD_InDeId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The intune device id of the Base.
-   **Required**: Optional

### IP Address

-   **Type**: text
-   **Developer Name**: `SD_IpAd`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The ip address of the Base.
-   **Required**: Optional

### Lifetime In Months

-   **Type**: int
-   **Developer Name**: `SD_LiInMo`
-   **Attribute Set**: [Life Cycle Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-life-cycle-information.md)
-   **Description**: The lifetime in months of the Base.
-   **Required**: Optional

### Local FQDN

-   **Type**: text
-   **Developer Name**: `SD_LoFq`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The local fqdn of the Base.
-   **Required**: Optional

### MAC Address

-   **Type**: text
-   **Developer Name**: `SD_MaAd`
-   **Attribute Set**: [Network Adapter Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-adapter-details.md)
-   **Description**: The mac address of the Base.
-   **Required**: Optional

### Recycle Date

-   **Type**: date
-   **Developer Name**: `SD_ReDa`
-   **Attribute Set**: [Life Cycle Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-life-cycle-information.md)
-   **Description**: The recycle date of the Base.
-   **Required**: Optional

### Serial Number

-   **Type**: text
-   **Developer Name**: `SD_SeNu`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The serial number of the Base.
-   **Required**: Optional

### Server Port

-   **Type**: text
-   **Developer Name**: `SD_SePo`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The server port of the Base.
-   **Required**: Optional

### Status

-   **Type**: text
-   **Developer Name**: `SD_St`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The status of the Base. Possible values are:

    -   `Decommissioned`
    -   `In Build`
    -   `In Stock`
    -   `In Test`
    -   `In Use`
    -   `Missing`
    -   `New`
    -   `Production`
    -   `Retired`
-   **Required**: Optional

### Type

-   **Type**: text
-   **Developer Name**: `SD_Ty`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The type of the Base.
-   **Required**: Optional

### Uptime

-   **Type**: text
-   **Developer Name**: `SD_Up`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The uptime of the Base.
-   **Required**: Optional

### UsedBy (User Group)

-   **Type**: text
-   **Developer Name**: `SD_UsuGr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The usedby (user group) of the Base.
-   **Required**: Optional

### UsedBy (User)

-   **Type**: text
-   **Developer Name**: `SD_Usu`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The usedby (user) of the Base.
-   **Required**: Optional

### UUID

-   **Type**: text
-   **Developer Name**: `SD_Uu`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The uuid of the Base.
-   **Required**: Optional

