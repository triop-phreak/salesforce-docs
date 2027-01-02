---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d06520eee74fe8cbebc1ff87812259f451ca7302bfd6134c5fbace286502453
title: UserUIPreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-useruipreference.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-useruipreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a238b1ceaa9a9308523ed222cb360cbda45041c68fc43d11e10f3f9c3fc58c3
products:
  - Salesforce Platform
---

# UserUIPreference

Represents user preferences for Salesforce components. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserUIPreference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_useruipreference.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncOperationTrackers`|Async Operation Trackers|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|User UI Preference ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ObjectScope`|Object API Name|string| |40| | |
|`PreferenceAttribute`|Type|picklist| |255| | |
|`SourceScope`|Source|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`Value`|Value|textarea| |131072| | |

