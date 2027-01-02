---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 138ff9467d776140bd83e1eb082830640245d11e7eebcf72529b5e151421cf28
title: Azure SQL Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure-sql-server.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure-sql-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 596286f45634ecda89e19aca7f4664d60d0ed4e334ebc6d700bb824d4e2b9139
products:
  - Agentforce IT Service
---

# Azure SQL Server

Represents an Azure SQL Server configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Azure.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure SQL Server|
|Developer Name|`SD_AzSqSe`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Azure](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure.md)|
|Rule Name|Default rule for all Netapp Clusters|
|Identifier(s)|MAC address|

## Attributes

### Virtual IP Address

-   **Type**: text
-   **Developer Name**: `SD_ViIpAd1`
-   **Attribute Set**: [Hardware and Network](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-hardware-and-network.md)
-   **Description**: The virtual ip address of the Azure SQL Server.
-   **Required**: Optional

