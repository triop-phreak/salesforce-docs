---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 430a1e68e9b6673a041e69e5b77449a0dd86adbfa1de61c5ab1b11158f221dbb
title: RecommendationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recommendationresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recommendationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ba46dcb945222c258d5b00a92601512ac90f9dd2b1d4f7945bf574bd4244b8a
products:
  - Salesforce Platform
---

# RecommendationResponse

Represents the user responses to a presented offer or recommendation for Einstein Next Best Action. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RecommendationResponse](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recommendationresponse.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionReference`|Action Name at Time of Response|string| |255| | |
|`ContextRecord`|Context Record ID|string| |15| | |
|`ContextRecordName`|Context Record Name at Time of Response|string| |255| | |
|`ContextRecordType`|Context Object|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Recommendation Response ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`OnBehalfOf`|On Behalf of ID|string| |15| | |
|`OnBehalfOfName`|On Behalf of Name at Time of Response|string| |255| | |
|`OnBehalfOfType`|On Behalf of Object|string| |255| | |
|`RecommendationKey`|Recommendation Key|string| |255| | |
|`RecommendationName`|Recommendation Name at Time of Response|string| |255| | |
|`RecommendationType`|Recommendation Object|string| |255| | |
|`Response`|Response|picklist| |255| | |
|`StrategyReference`|Strategy Name at Time of Response|string| |255| | |
|`StrategyVersion`|Strategy Version at Time of Response|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

