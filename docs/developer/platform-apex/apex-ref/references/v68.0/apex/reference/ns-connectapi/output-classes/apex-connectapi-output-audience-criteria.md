---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3641d7c22aca5579cefe33c675aa16a611406da3fa40df13802110c682fa29bf
title: ConnectApi.AudienceCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-audience-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1e412992fb3d1981cae3699996a4c2fefcad423b3d7b949a24e1b2faa03a905
products:
  - Salesforce Platform
---

# ConnectApi.AudienceCriteria

Custom recommendation audience criteria.

This class is abstract.

This class is a superclass of:

-   [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-custom-list-audience-criteria.md)
-   [ConnectApi.NewUserAudienceCriteria](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-new-user-audience-criteria.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`type`|[`ConnectApi.​RecommendationAudience​CriteriaType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationaudiencecriteriatype)|Specifies the custom recommendation audience criteria type. One of these values:<ul><li>`CustomList`—A custom list of users makes up the audience.</li><li>`MaxDaysInCommunity`—New members make up the audience.</li></ul>|36.0|

**See Also**  


-   [ConnectApi.RecommendationAudience](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recommendation-audience.md)

