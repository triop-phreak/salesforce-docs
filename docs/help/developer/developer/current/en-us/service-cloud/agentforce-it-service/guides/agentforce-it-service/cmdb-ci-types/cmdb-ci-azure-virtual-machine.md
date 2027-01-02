---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c69945f860b4650b8244b03052a2a0bd54edef07ed716f21b3e17067616f4a0
title: Azure Virtual Machine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure-virtual-machine.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure-virtual-machine.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63c2a7b3754ae298bd34787e2e190f0891c263c7de3097ac69aaf1553a944cd3
products:
  - Agentforce IT Service
---

# Azure Virtual Machine

Represents an Azure Virtual Machine configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Server.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure Virtual Machine|
|Developer Name|`SD_AzViMa`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Server](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-server.md)|
|Rule Name|Default rule for all Serial Servers|
|Identifier(s)|MAC address|

## Attributes

### Deployment Id

-   **Type**: text
-   **Developer Name**: `SD_DeId1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The deployment id of the Azure Virtual Machine.
-   **Required**: Optional

### Deployment Label

-   **Type**: text
-   **Developer Name**: `SD_DeLa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The deployment label of the Azure Virtual Machine.
-   **Required**: Optional

### Deployment Name

-   **Type**: text
-   **Developer Name**: `SD_DeNa1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The deployment name of the Azure Virtual Machine.
-   **Required**: Optional

### Fully Qualified Domain Names

-   **Type**: text
-   **Developer Name**: `SD_FuQuDoN`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The fully qualified domain names of the Azure Virtual Machine.
-   **Required**: Optional

### Health State

-   **Type**: text
-   **Developer Name**: `SD_HeSt`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The health state of the Azure Virtual Machine.
-   **Required**: Optional

### Public IP Address

-   **Type**: text
-   **Developer Name**: `SD_PuIpAd`
-   **Attribute Set**: [Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-instance-details.md)
-   **Description**: The public ip address of the Azure Virtual Machine.
-   **Required**: Optional

### Resource Group

-   **Type**: text
-   **Developer Name**: `SD_ReGr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The resource group of the Azure Virtual Machine.
-   **Required**: Optional

### Subscription Id

-   **Type**: text
-   **Developer Name**: `SD_SuId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The subscription id of the Azure Virtual Machine.
-   **Required**: Optional

### VM Disk Name

-   **Type**: text
-   **Developer Name**: `SD_VmDiNa`
-   **Attribute Set**: [VM Disk Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-vm-disk-details.md)
-   **Description**: The vm disk name of the Azure Virtual Machine.
-   **Required**: Required

### VM Disk Size

-   **Type**: text
-   **Developer Name**: `SD_VmDiSi`
-   **Attribute Set**: [VM Disk Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-vm-disk-details.md)
-   **Description**: The vm disk size of the Azure Virtual Machine.
-   **Required**: Optional

### VM Guest Full Name

-   **Type**: text
-   **Developer Name**: `SD_VmGuFuN`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The vm guest full name of the Azure Virtual Machine.
-   **Required**: Optional

