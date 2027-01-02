---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16c5288ac5a22eb5b2c3927cad28211871b8c3ff623b3d7b8b37425f86372710
title: PersonalizationDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personalizationdecision.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personalizationdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffc8f14bb62d6fe51fc7cf2ffb5ad385cb31e50d89fabf222c9ec80745fcb1df
products:
  - Salesforce Platform
---

# PersonalizationDecision

Represents a set of targeting rules within a personalization point that determine an individual's eligibility to receive personalized content and the content to deliver. Available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PersonalizationDecision](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personalizationdecision.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Decision API Name|string| |80| | |
|`Id`|Personalization Decision ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Decision Name|string| |255| | |
|`PersonalizationPointId`|Personalization Point ID|reference| |18| | |
|`PersonalizerId`|Recommender ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

