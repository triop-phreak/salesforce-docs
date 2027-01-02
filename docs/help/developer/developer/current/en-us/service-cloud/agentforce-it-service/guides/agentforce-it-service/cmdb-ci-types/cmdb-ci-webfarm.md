---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 652a4a904ceefe16fe45030e799a798318f273b44988930842a6f10f2a9ee273
title: WebFarm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-webfarm.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-webfarm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3068a7e299f7b196ea1d8fd879759c70b3714a3f01b7da65fd7101b5c197f052
products:
  - Agentforce IT Service
---

# WebFarm

Represents a WebFarm configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Component.

## Configuration Item Type Definition

|||
|-|-|
|Name|WebFarm|
|Developer Name|`SD_Webxx`|
|Component|Yes|
|Parent|[Component](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-component.md)|
|End User Compute/Unmetered|All components are unmetered|
|Rule Name|No identification rule is defined for this CI type.|

## Attributes

### Asset Name

-   **Type**: text
-   **Developer Name**: `SD_AsNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The asset name of the WebFarm.
-   **Required**: Optional

### Operational Status

-   **Type**: text
-   **Developer Name**: `SD_OpSt1`
-   **Attribute Set**: [Virtual Machine Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-virtual-machine-details.md)
-   **Description**: The operational status of the WebFarm.
-   **Required**: Optional

