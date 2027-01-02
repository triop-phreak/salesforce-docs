---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1c7bc76197bac6fd5c4edf4e76357964598cda714b49ab0877f59ae70fa8cef
title: InternalOrgUnitCommChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-internalorgunitcommchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-internalorgunitcommchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c83f33f057704accd9e71a740df688b5e630d1865e6a19c6c930d7a3c99fcf02
products:
  - Salesforce Platform
---

# InternalOrgUnitCommChannel

Represents the communication channel for the internal organization unit. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InternalOrgUnitCommChannel in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChannelIdentifier`|Channel Identifier|string| |40| | |
|`CommunicationChannelTypeId`|Communication Channel Type ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Internal Organization Unit Communication Channel ID|id| |18| | |
|`InternalOrganizationUnitId`|Internal Organization Unit ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

