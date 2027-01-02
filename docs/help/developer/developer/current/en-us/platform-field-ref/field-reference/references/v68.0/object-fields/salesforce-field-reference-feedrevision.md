---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a2f7d9cf6968f3b5cf73fe14c1a74cc16471d3f72cdbdafddcf7f9932d017bd
title: FeedRevision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-feedrevision.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-feedrevision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d7335311352b28adf16ab9c02628fcf1093da3835db7903cddc58bd2c28ec6d
products:
  - Salesforce Platform
---

# FeedRevision

Holds the revision history of a specific feed item or comment, including a list of attributes that changed for each revision. This object is available in API version 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FeedRevision](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedrevision.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EditedAttribute`|Edited Attribute|picklist| |40| | |
|`FeedEntityId`|Feed Entity ID|reference| |18| | |
|`Id`|Feed Revision ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsValueRichText`|Is Value RichText|boolean| | | | |
|`OriginNetworkId`|Network ID|reference| |18| | |
|`Revision`|Revision|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|textarea| |10000| | |

