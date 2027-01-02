---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce84e61fdcbd1310c0b1a5e87a7e31f6102993d165039eef45bc717d5d3fff78
title: ConnectApi.RecommendationDefinitionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-recommendation-definition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-recommendation-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b826ee0e66508edb2917d0eadea38209aa1d74340d4ee23751d9f4078e28e494
products:
  - Salesforce Platform
---

# ConnectApi.RecommendationDefinitionInput

A custom recommendation definition.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`actionUrl`|String|URL for acting on the custom recommendation, for example, the URL to join a group.|Required to create a recommendation definition<br/>Optional to update a recommendation definition|35.0|
|`actionUrlName`|String|Text label for the action URL in the user interface, for example, “Launch.”|Required to create a recommendation definition<br/>Optional to update a recommendation definition|35.0|
|`explanation`|String|Explanation, or body, of the custom recommendation.|Required to create a recommendation definition<br/>Optional to update a recommendation definition|35.0|
|`name`|String|Name of the custom recommendation definition. The name is displayed in Setup.|Required to create a recommendation definition<br/>Optional to update a recommendation definition|35.0|
|`title`|String|Title of the custom recommendation definition.|Optional|35.0|

**See Also**  


-   [createRecommendationDefinition(communityId, recommendationDefinition)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#createrecommendationdefinitioncommunityid-recommendationdefinition)

