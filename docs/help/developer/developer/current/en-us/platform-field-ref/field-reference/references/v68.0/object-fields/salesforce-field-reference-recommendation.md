---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4705b6a04dbf781d6fa01bd4924ada4358bdbfcc6b2ed60590bae83ca45266cd
title: Recommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7543225749e6e96716957e8882e4410c9ebb868dd3e957407da33a8a1be3d42
products:
  - Salesforce Platform
---

# Recommendation

Represents the recommendations surfaced as offers and actions for Einstein Next Best Action. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Recommendation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recommendation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcceptanceLabel`|Acceptance Label|string| |80| | |
|`ActionReference`|Action|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`ExternalId`|External Id|string| |255| | |
|`Id`|Recommendation ID|id| |18| | |
|`ImageId`|Asset File ID|reference| |18| | |
|`IsActionActive`|Is Action Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`NetworkId`|Network ID|reference| |18| | |
|`RecommendationKey`|RecommendationResponse Identifier|string| |255| | |
|`RecommendationMode`|Recommendation Mode|picklist| |255| | |
|`RecommendationScore`|Recommendation Score|double| | |5|2|
|`RejectionLabel`|Rejection Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

