---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92df2fbd26a460df740a6f2a43fe9d1ab138d35ad922d4d3f529f6ff56a6a133
title: Azure VMSS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure-vmss.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure-vmss.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe1437803cc1b4c5753f9747eb871f2f1b4ffe1e8dfaf83bb8c2303cbcf61b5a
products:
  - Agentforce IT Service
---

# Azure VMSS

Represents an Azure VMSS configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Azure.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure VMSS|
|Developer Name|`SD_AzVm`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Azure](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure.md)|
|Rule Name|Default rule for all NetApp|
|Identifier(s)|MAC address|

## Attributes

### Type

-   **Type**: text
-   **Developer Name**: `SD_Ty`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The type of the Azure VMSS.
-   **Required**: Optional

