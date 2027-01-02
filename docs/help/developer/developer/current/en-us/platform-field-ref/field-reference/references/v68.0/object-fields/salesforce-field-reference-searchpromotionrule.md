---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 884002dd6dc6f31a412df0229e279ef7604e3e07885282aee09c8f6710e67375
title: SearchPromotionRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-searchpromotionrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-searchpromotionrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 943473a2ebc0366c55097aaa38b33cfcc6821b36dd11ea6c7a010b08bc36abcc
products:
  - Salesforce Platform
---

# SearchPromotionRule

Represents a promoted search term, which is one or more keywords that you associate with a Salesforce Knowledge article. When a user’s search query includes these keywords, the associated article is returned first in search results. This object is available in API version 31.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SearchPromotionRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_searchpromotionrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Search Promotion Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PromotedEntityId`|Promoted Entity ID|reference| |18| | |
|`Query`|Term|string| |100| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

