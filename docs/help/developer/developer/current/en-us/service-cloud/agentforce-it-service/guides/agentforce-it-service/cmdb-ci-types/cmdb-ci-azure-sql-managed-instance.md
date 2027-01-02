---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be1236038603b55a1caad127cba12a8808576413b1d13bec784117924d1af4bc
title: Azure SQL Managed Instance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-azure-sql-managed-instance.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure-sql-managed-instance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4378b620c96e3a442cda303e2b0fc4028c37d6d462a3913b0c70436a1687ebd1
products:
  - Agentforce IT Service
---

# Azure SQL Managed Instance

Represents an Azure SQL Managed Instance configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Azure.

## Configuration Item Type Definition

|||
|-|-|
|Name|Azure SQL Managed Instance|
|Developer Name|`SD_AzSqMaI`|
|Component|No|
|End User Compute/Unmetered|No|
|Parent|[Azure](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-azure.md)|
|Rule Name|Default rule for all Subnets|
|Identifier(s)|MAC address|

## Attributes

### Network Interface Name

-   **Type**: text
-   **Developer Name**: `SD_NeInNa`
-   **Attribute Set**: [Network Interface Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-network-interface-details.md)
-   **Description**: The network interface name of the Azure SQL Managed Instance.
-   **Required**: Required

