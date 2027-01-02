---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c70269035df2bc5f51b64e3343589ff77417e93b33f783660a38a0c81374593
title: Cloud Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-cloud-resource.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-cloud-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca23f866bdee53335918647aeabc61cfef83f23e1f28152efd5d675342dd9c8d
products:
  - Agentforce IT Service
---

# Cloud Resource

Represents a Cloud Resource configuration item in the Configuration Management Database (CMDB).

## Configuration Item Type Definition

|||
|-|-|
|Name|Cloud Resource|
|Developer Name|`SD_ClRe`|
|Component|No|
|Parent|[Base](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-base.md)|
|End User Compute/Unmetered|No|
|Rule Name|No identification rule is defined for this CI type.|

## Attributes

### Availability Zone

-   **Type**: text
-   **Developer Name**: `SD_AvZo`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The availability zone of the Cloud Resource.
-   **Required**: Optional

### Host Name

-   **Type**: text
-   **Developer Name**: `SD_HoNa`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The host name of the Cloud Resource.
-   **Required**: Optional

### Local FQDN

-   **Type**: text
-   **Developer Name**: `SD_LoFq`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The local fqdn of the Cloud Resource.
-   **Required**: Optional

