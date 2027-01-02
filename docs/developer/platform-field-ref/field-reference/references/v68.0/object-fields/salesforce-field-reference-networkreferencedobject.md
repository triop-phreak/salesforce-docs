---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2018b591869ab9e8b66123c2bddfc67d8b1b33d8444f75e6ff3993dc0840394
title: NetworkReferencedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkreferencedobject.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkreferencedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4f4ee684d567f801e95602baffc20db4e1395bb71e7a9174d0cc8dcf230977
products:
  - Salesforce Platform
---

# NetworkReferencedObject

A junction object that associates the loyalty program with the Experience Cloud site. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see NetworkReferencedObject in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Network Referenced Object ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetworkId`|Network ID|reference| |18| | |
|`ReferencedObjectId`|Referenced Object ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

