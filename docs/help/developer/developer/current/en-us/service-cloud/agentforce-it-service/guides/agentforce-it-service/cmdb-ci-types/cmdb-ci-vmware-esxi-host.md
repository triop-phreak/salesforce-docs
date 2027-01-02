---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5b94171184f6ac50287313266154ae80fa1d8fb3b0361bdcd7ea7e0c5005a3b
title: VMWare ESXi Host
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-vmware-esxi-host.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-vmware-esxi-host.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d44b8e9e78893d59bb8a24d802a11135b43b69e3b1c40c508302928bea07c10
products:
  - Agentforce IT Service
---

# VMWare ESXi Host

Represents a VMWare ESXi Host configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of VMWare VCenter.

## Configuration Item Type Definition

|||
|-|-|
|Name|VMWare ESXi Host|
|Developer Name|`SD_VmEsHo`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[VMWare VCenter](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-vmware-vcenter.md)|
|Rule Name|Default rule for all Apache Tomcat Servers|
|Identifier(s)|IP Address Process Name Server Port|

## Attributes

### ESXi Name

-   **Type**: text
-   **Developer Name**: `SD_EsNa`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The esxi name of the VMWare ESXi Host.
-   **Required**: Required

### ESXi Vendor

-   **Type**: text
-   **Developer Name**: `SD_EsVe`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The esxi vendor of the VMWare ESXi Host.
-   **Required**: Optional

### ESXi Version

-   **Type**: text
-   **Developer Name**: `SD_EsVe1`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The esxi version of the VMWare ESXi Host.
-   **Required**: Optional

### License Product Name

-   **Type**: text
-   **Developer Name**: `SD_LiPrNa`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The license product name of the VMWare ESXi Host.
-   **Required**: Optional

### License Product Version

-   **Type**: text
-   **Developer Name**: `SD_LiPrVe`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The license product version of the VMWare ESXi Host.
-   **Required**: Optional

### Product Line Id

-   **Type**: text
-   **Developer Name**: `SD_PrLiId`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The product line id of the VMWare ESXi Host.
-   **Required**: Optional

### VM Count

-   **Type**: text
-   **Developer Name**: `SD_VmCo`
-   **Attribute Set**: [ESXi Host Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-esxi-host-details.md)
-   **Description**: The vm count of the VMWare ESXi Host.
-   **Required**: Optional

