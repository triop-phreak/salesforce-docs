---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1d1c0b28f014e43d13caf554871d18cb4da9db42bcd9fa7fe7dc9da4453393c
title: WorkBadge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workbadge.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workbadge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93048f7712262aac36466f3ba422ba0b66ae4df0b834c1122bb5c28b6402db0e
products:
  - Salesforce Platform
---

# WorkBadge

Represents information about who the badge was given to and which badge was given. A WorkBadge record is created for each recipient of a WorkBadgeDefinition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkBadge](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workbadge.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefinitionId`|Badge ID|reference| |18| | |
|`Description`|Description|textarea| |4000| | |
|`GiverId`|User ID|reference| |18| | |
|`Id`|Badge Received ID|id| |18| | |
|`ImageUrl`|Image|url| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Message`|Message|textarea| |4000| | |
|`NetworkId`|Network ID|reference| |18| | |
|`RecipientId`|User ID|reference| |18| | |
|`SourceId`|Thanks ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

