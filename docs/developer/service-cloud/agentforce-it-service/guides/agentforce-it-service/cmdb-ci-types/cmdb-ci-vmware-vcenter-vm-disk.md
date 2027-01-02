---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a83930f134c7a3c5f175b5f5edde4c2158cbd3635074c61c99e3d4c7ab30f0da
title: VMWare VCenter VM Disk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-vmware-vcenter-vm-disk.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-vmware-vcenter-vm-disk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaa4fa0d4ed80680d93a71b858945c7b4acc4e74378aa24417fe7f119c2d3ff6
products:
  - Agentforce IT Service
---

# VMWare VCenter VM Disk

Represents a VMWare VCenter VM Disk configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Component.

## Configuration Item Type Definition

|||
|-|-|
|Name|VMWare VCenter VM Disk|
|Developer Name|`SD_VmVcVmD`|
|Component|Yes|
|Parent|[Component](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-component.md)|
|End User Compute/Unmetered|All components are unmetered|
|Rule Name|No identification rule is defined for this CI type.|

## Attributes

### VM Disk Name

-   **Type**: text
-   **Developer Name**: `SD_VmDiNa`
-   **Attribute Set**: [VM Disk Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-vm-disk-details.md)
-   **Description**: The vm disk name of the VMWare VCenter VM Disk.
-   **Required**: Optional

### VM Disk Size

-   **Type**: text
-   **Developer Name**: `SD_VmDiSi`
-   **Attribute Set**: [VM Disk Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-vm-disk-details.md)
-   **Description**: The vm disk size of the VMWare VCenter VM Disk.
-   **Required**: Optional

