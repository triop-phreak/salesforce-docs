---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 995dcba07b0bdb851c733f5d4d0cc1d35d74d2cd81395a82227613d3413257d3
title: ConnectApi.CustomListAudienceCriteriaInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-custom-list-audience-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-custom-list-audience-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9577e13a3578e9aef20e9a89b913f5df4c394c4ecdf03747e41fc94601298345
products:
  - Salesforce Platform
---

# ConnectApi.CustomListAudienceCriteriaInput

Criteria for the custom list type of custom recommendation audience.

Subclass of [ConnectApi.AudienceCriteriaInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criteria.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`member​OperationType`|[`ConnectApi.​Recommendation​AudienceMember​OperationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationaudiencememberoperationtype)|The operation to carry out on the audience members. Values are:<ul><li>`Add`—Adds specified members to the audience.</li><li>`Remove`—Removes specified members from the audience.</li></ul>|Required to update a recommendation audience<br/>Don’t use or specify `null` to create a recommendation audience|36.0|
|`members`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A collection of user IDs.<br/>When updating an audience, you can include up to 100 members. An audience can have up to 100,000 members, and each Experience Cloud site can have up to 100 audiences.|Required to update a recommendation audience<br/>Don’t use or specify `null` to create a recommendation audience|36.0|

