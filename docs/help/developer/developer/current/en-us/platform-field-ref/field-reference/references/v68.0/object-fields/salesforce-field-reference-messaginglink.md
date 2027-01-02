---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b24a4bd21aee9d8d87968fec888aebe23f9c7560afb165a11954271fb6976c46
title: MessagingLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messaginglink.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messaginglink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4b84bc880f5b224ad58bd80d65d4078368b7ec65770384075e2cf69ed4f680e
products:
  - Salesforce Platform
---

# MessagingLink

Represents the link between a Messaging Channel and where it's shared. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messaginglink.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EntityType`|Custom Object Definition ID|picklist| |255| | |
|`Id`|Messaging Link ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`ShouldAttemptAutoLink`|Attempt to auto-link record|boolean| | | | |
|`ShouldPromptCreate`|Prompt to manually create link|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

