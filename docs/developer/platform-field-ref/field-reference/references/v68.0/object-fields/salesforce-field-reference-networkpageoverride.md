---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b9e66d8daaf152f5ecc0a7d43748cb45349c05b5ae0b34ce5bb33d49a692dfb
title: NetworkPageOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkpageoverride.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkpageoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f29799f1ddc21b918261f0c1d02514ea4ae9c5bccaf630c2def60d1afa79327f
products:
  - Salesforce Platform
---

# NetworkPageOverride

Represents information about custom pages used to override the default pages in Experience Cloud sites. You can create Experience Builder or Visualforce pages and override the default pages in a site. Using custom pages allows you to create a more personalized experience for your users. This object is available in API version 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkPageOverride](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkpageoverride.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Experience Page Override Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`OverrideSetting`|Page Override Setting|picklist| |255| | |
|`OverrideType`|Page Override Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

