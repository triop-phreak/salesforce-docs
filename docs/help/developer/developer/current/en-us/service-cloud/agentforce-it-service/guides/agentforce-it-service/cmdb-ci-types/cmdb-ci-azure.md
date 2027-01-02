---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aba8f21d5ff08abeae4275a8273fa9d291484196109deb86f700fca06733c98
title: Azure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c16278639571e46e4afee48ca2288bfddf63528845a03899e2fe3b3500c5e949
products:
  - Agentforce IT Service
---

# Azure

Represents an Azure configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Cloud Resource.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure|
|Developer Name|`SD_Azuxx`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Cloud Resource](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-cloud-resource.md)|
|Rule Name|Default rule for all Application Services|
|Identifier(s)|Server IP Address Application Name|

## Attributes

### Resource Group

-   **Type**: text
-   **Developer Name**: `SD_ReGr`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The resource group of the Azure.
-   **Required**: Optional

### Subscription Id

-   **Type**: text
-   **Developer Name**: `SD_SuId`
-   **Attribute Set**: [Asset Primary Information](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-asset-primary-information.md)
-   **Description**: The subscription id of the Azure.
-   **Required**: Optional

