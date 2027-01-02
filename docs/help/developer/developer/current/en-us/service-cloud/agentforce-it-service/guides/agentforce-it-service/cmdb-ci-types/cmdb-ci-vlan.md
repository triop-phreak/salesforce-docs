---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e08c1b9c1915b02c7d7404a8a1240e1fbf4d5eab013a7e19393f13c347edd1de
title: VLAN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-vlan.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-vlan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92ea0eb3dd85c024d3c67a0b99f23952353a8a60a5e97e622f611375567c287f
products:
  - Agentforce IT Service
---

# VLAN

Represents a VLAN configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Component.

## Configuration Item Type Definition

|||
|-|-|
|Name|VLAN|
|Developer Name|`SD_Vlaxx`|
|Component|Yes|
|Parent|[Component](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-component.md)|
|Rule Name|No identification rule is defined for this CI type.|
|End User Compute/Unmetered|All components are unmetered|

## Attributes

### Port

-   **Type**: text
-   **Developer Name**: `SD_Po`
-   **Attribute Set**: [Software Instance Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-software-instance-details.md)
-   **Description**: The port of the VLAN.
-   **Required**: Optional

### VLAN ID

-   **Type**: text
-   **Developer Name**: `SD_VlId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The vlan id of the VLAN.
-   **Required**: Optional

