---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b935c3a424546584c031e75830e068c335596a296712768a28eb6117c373ec4f
title: VMWare VCenter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-vmware-vcenter.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-vmware-vcenter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50a0eac8c69055ec76f459a0d9278d6459403adeff1a83e2a52aead5c8b91695
products:
  - Agentforce IT Service
---

# VMWare VCenter

Represents a VMWare VCenter configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Cloud Resource.

## Configuration Item Type Definition

|||
|-|-|
|Name|VMWare VCenter|
|Developer Name|`SD_VmVc1`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Cloud Resource](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-cloud-resource.md)|
|Rule Name|Default rule for all Netapp Clustered Filers|
|Identifier(s)|MAC address|

## Attributes

### Cores per Processor

-   **Type**: int
-   **Developer Name**: `SD_CoPePr`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The cores per processor of the VMWare VCenter.
-   **Required**: Optional

### CPU Manufacturer

-   **Type**: text
-   **Developer Name**: `SD_CpMa`
-   **Attribute Set**: [System Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-system-information.md)
-   **Description**: The cpu manufacturer of the VMWare VCenter.
-   **Required**: Optional

### FPU Type

-   **Type**: text
-   **Developer Name**: `SD_FpTy`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The fpu type of the VMWare VCenter.
-   **Required**: Optional

### Host Id

-   **Type**: text
-   **Developer Name**: `SD_HoId`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The host id of the VMWare VCenter.
-   **Required**: Optional

### Logged In At

-   **Type**: date
-   **Developer Name**: `SD_LoInAt`
-   **Attribute Set**: [Last Logged In Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md)
-   **Description**: The logged in at of the VMWare VCenter.
-   **Required**: Optional

### Logged In By

-   **Type**: text
-   **Developer Name**: `SD_LoInBy`
-   **Attribute Set**: [Last Logged In Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-last-logged-in-information.md)
-   **Description**: The logged in by of the VMWare VCenter.
-   **Required**: Optional

### Threads per Processor Core

-   **Type**: int
-   **Developer Name**: `SD_ThPePrC`
-   **Attribute Set**: [Processor Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-processor-details.md)
-   **Description**: The threads per processor core of the VMWare VCenter.
-   **Required**: Optional

### UUID

-   **Type**: text
-   **Developer Name**: `SD_Uu`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The uuid of the VMWare VCenter.
-   **Required**: Optional

### Virtual IP Address

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd1`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The virtual ip address of the VMWare VCenter.
-   **Required**: Optional

### Zone Name

-   **Type**: text
-   **Developer Name**: `SD_ZoNa`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The zone name of the VMWare VCenter.
-   **Required**: Optional

