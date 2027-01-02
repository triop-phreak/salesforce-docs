---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df48fd06296aee65a370aeab59a60b9aa881683fd21e3dd6c1df3c46cd63e478
title: ConnectApi.RecommendationAudience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-recommendation-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommendation-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c08a5049a1139d8dabe3a6fc1cb0ca94ac0c2db4a67a2027efa01904816877ea
products:
  - Salesforce Platform
---

# ConnectApi.RecommendationAudience

A custom recommendation audience.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`criteria`|[`ConnectApi.AudienceCriteria`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-criteria.md)|The criteria for the custom recommendation audience type.|36.0|
|`id`|String|18-character ID of the custom recommendation audience.|35.0|
|`memberCount`|Integer|Number of members in the custom recommendation audience.**Important**: This property is available only in version 35.0. In version 36.0 and later, this property is available in [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-custom-list-audience-criteria.md).Members of the custom recommendation audience.|35.0 only|
|`members`|[`ConnectApi.​UserReferencePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-reference-collection.md#connectapiuserreferencepage)|**Important**: This property is available only in version 35.0. In version 36.0 and later, this property is available in [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-custom-list-audience-criteria.md).Members of the custom recommendation audience.|35.0 only|
|`modifiedBy`|[`ConnectApi.User`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user.md#connectapiuser)|User who last modified the custom recommendation audience.|36.0|
|`modifiedDate`|Datetime|ISO 8601 format date string, for example, 2011-02-25T18:24:31.000Z.|36.0|
|`name`|String|Name of the custom recommendation audience.|35.0|
|`url`|String|URL to the custom recommendation audience.|35.0|

**See Also**  


-   [ConnectApi.RecommendationAudiencePage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recommendation-audience-collection.md)

