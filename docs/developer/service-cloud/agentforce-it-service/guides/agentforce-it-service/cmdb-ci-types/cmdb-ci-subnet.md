---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6d1f43af49f02a26d73ccee3c63aa2eb86a037a122d312826afb09fa87b5c2a
title: Subnet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-subnet.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-subnet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff77e618acb5d48c5fe3a9bdc9a177964a51a8016c9c75787e1bac1d2dc79d28
products:
  - Agentforce IT Service
---

# Subnet

Represents a Subnet configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Network Device.

## Configuration Item Type Definition

|||
|-|-|
|Name|Subnet|
|Developer Name|`SD_Subxx`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Network Device](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-network-device.md)|
|Rule Name|Default rule for all IO Device Servers|
|Identifier(s)|MAC address|

## Attributes

### Region

-   **Type**: text
-   **Developer Name**: `SD_Re`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The region of the Subnet.
-   **Required**: Optional

### State

-   **Type**: text
-   **Developer Name**: `SD_St1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The state of the Subnet.
-   **Required**: Optional

### Subnet ID

-   **Type**: text
-   **Developer Name**: `SD_SuId1`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The subnet id of the Subnet.
-   **Required**: Optional

