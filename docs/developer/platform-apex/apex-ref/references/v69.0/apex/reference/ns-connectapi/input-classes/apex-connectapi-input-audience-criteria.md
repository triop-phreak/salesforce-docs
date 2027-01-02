---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c024196df31b2ee154e8734b0b91f73716c7b220ee9b6f44fc5957c1b97ef807
title: ConnectApi.AudienceCriteriaInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-audience-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e570bd0bb6c8e5bf8a997bfa63da201deafdc0cfd8152d496ad6ac110a09ed3
products:
  - Salesforce Platform
---

# ConnectApi.AudienceCriteriaInput

Custom recommendation audience criteria type.

This class is abstract and has no public constructor. You can make an instance only of a subclass.

Superclass for:

-   [ConnectApi.CustomListAudienceCriteriaInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-custom-list-audience-criteria.md)
-   [ConnectApi.NewUserAudienceCriteriaInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-new-user-audience-criteria.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`type`|[`ConnectApi.​Recommendation​Audience​CriteriaType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationaudiencecriteriatype)|Specifies the custom recommendation audience criteria type. One of these values:<ul><li>`CustomList`—A custom list of users makes up the audience.</li><li>`MaxDaysInCommunity`—New members make up the audience.</li></ul>|Optional<br/>If not specified, defaults to `CustomList`.|36.0|

**See Also**  


-   [ConnectApi.RecommendationAudienceInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-recommendation-audience.md)

