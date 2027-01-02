---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc1080fef59de0b6fe42c3b065c2624675016e80c4ca02d096ba4583566c130f
title: PersonalizationSchema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personalizationschema.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personalizationschema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4bc16c0a6c41f8f44d263a29aea2e25eca738a43f82f4e4aaa580c12f39b8f0
products:
  - Salesforce Platform
---

# PersonalizationSchema

Represents a personalization response template that’s used when you build a personalization decision. Available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PersonalizationSchema](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personalizationschema.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |40| | |
|`DeveloperName`|Content Schema API Name|string| |40| | |
|`Id`|Content Schema ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Content Schema Name|string| |255| | |
|`PersonalizationType`|Personalization Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

