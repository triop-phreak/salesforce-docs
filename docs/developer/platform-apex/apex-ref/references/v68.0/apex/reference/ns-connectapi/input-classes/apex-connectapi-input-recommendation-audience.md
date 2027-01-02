---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a4cb2608a67ffd82b6e503563417ba15961229a26ac7db14a8331bc622e19cc
title: ConnectApi.RecommendationAudienceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-recommendation-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-recommendation-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a38ac1f76daa31d501545d1987eb9bad2e149f99b4e0aada6440e21e1325c2aa
products:
  - Salesforce Platform
---

# ConnectApi.RecommendationAudienceInput

A custom recommendation audience.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`criteria`|[`ConnectApi.AudienceCriteriaInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criteria.md)|The criteria for the custom recommendation audience type.|Optional<br/>If not specified when creating a recommendation audience, the audience criteria type defaults to custom list.|36.0|
|`memberOperation​Type`|[`ConnectApi.​Recommendation​AudienceMember​OperationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationaudiencememberoperationtype)|The operation to carry out on the audience members. **Important:** This property is available only in version 35.0. In version 36.0 and later, use [ConnectApi.CustomListAudienceCriteriaInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-custom-list-audience-criteria.md).<ul><li>`Add`—Adds specified members to the audience.</li><li>`Remove`—Removes specified members from the audience.</li></ul>|Required to update a recommendation audience<br/>Don’t use or specify `null` to create a recommendation audience|35.0 only|
|`members`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A collection of user IDs. **Important:** This property is available only in version 35.0. In version 36.0 and later, use [ConnectApi.CustomListAudienceCriteriaInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-custom-list-audience-criteria.md).<br/>When updating an audience, you can include up to 100 members. An audience can have up to 100,000 members, and each Experience Cloud site can have up to 100 audiences.|Required to update a recommendation audience<br/>Don’t use or specify `null` to create a recommendation audience|35.0 only|
|`name`|String|The unique name of the custom recommendation audience.|Optional to update a recommendation audience<br/>Required to create a recommendation audience|35.0|

**See Also**  


-   [createRecommendationAudience(communityId, recommendationAudience)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#createrecommendationaudiencecommunityid-recommendationaudience)

