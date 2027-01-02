---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99a2388b61681bb274b1c748f119c57a4aac8712e4bc4cbaec2d44b880f46946
title: ConnectApi.PardotBusinessUnitContextOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-pardot-business-unit-context-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pardot-business-unit-context-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90012fa462c13d1603933c0f81ccdc0a058b086170fbae4b60a0364b14912c4c
products:
  - Salesforce Platform
---

# ConnectApi.PardotBusinessUnitContextOutput

Pardot business unit context.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`businessUnits`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PardotBusiness​UnitContextItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pardot-business-unit-context-item.md)>|List of the Pardot business unit context items that the context user has access to.|55.0|
|`isSuccess`|Boolean|Indicates whether the requested resource was successfully provided.|55.0|
|`totalBusinessUnits`|Integer|Indicates the total number of Pardot business units that the context user has access to.|55.0|

