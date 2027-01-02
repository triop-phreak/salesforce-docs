---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab3848dcd33443f227ed56d1ba8ea1209545444d4cdaa94234909a8cebcbe629
title: MsgChannelAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-msgchannelavailability.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-msgchannelavailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d8b07f65e2fd2d7ebc4ee635310cd1b66524ebda13fe43d41643670f7626a3f
products:
  - Salesforce Platform
---

# MsgChannelAvailability

Represents the availability of a Messaging channel for a specific country. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MsgChannelAvailability](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_msgchannelavailability.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CountryCode`|Country Code|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Messaging Channel Availability ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

