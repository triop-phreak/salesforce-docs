---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af236094a905bd709bc72fcdba7e1e1461ade5c9c41444e9dd0ef4167ef40ee5
title: ConnectApi.PardotBusinessUnitContextItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-pardot-business-unit-context-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pardot-business-unit-context-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6970616e6a1a6c94e37a8dff5fa3716370899d0d42b45440a70a4c79452d60e8
products:
  - Salesforce Platform
---

# ConnectApi.PardotBusinessUnitContextItem

Pardot business unit context item.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|String|ID of the PardotTenant record.|55.0|
|`isCurrent`|Boolean|Specifies whether the business unit is selected as the context user's current business unit context in the business unit switcher of the Pardot Lightning app (`true`) or not (`false`).|55.0|
|`name`|String|Name of the Pardot business unit as it is specified in the `MasterLabel` of the PardotTenant record.|55.0|

**See Also**  


-   [ConnectApi.PardotBusinessUnitContextOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-pardot-business-unit-context-output.md)

