---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23dc66e9138da8962d63ae62817e5735c7f6d80728fb8b5e7ede9163b079ed4a
title: Azure App Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure-app-service.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure-app-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dc6a6db307bfbb185bd38b76198a71498843fd6390b2fecbd8bacc0f711938a
products:
  - Agentforce IT Service
---

# Azure App Service

Represents an Azure App Service configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Azure.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure App Service|
|Developer Name|`SD_AzApSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Azure](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure.md)|
|Rule Name|Default rule for all Switches|
|Identifier(s)|MAC address|

## Attributes

### Virtual IP Address

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd1`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The virtual ip address of the Azure App Service.
-   **Required**: Optional

