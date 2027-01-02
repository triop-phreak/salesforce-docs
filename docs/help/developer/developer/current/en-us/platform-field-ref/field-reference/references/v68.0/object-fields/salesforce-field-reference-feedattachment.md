---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 777a27b65a6991f2bbb09f820ab87446333e50c287f10c8a137f2c78dc9cd73d
title: FeedAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-feedattachment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-feedattachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20f16dcc6098b8f404b6f8f3930f374797dac75d51defb9d519e07d5058eed37
products:
  - Salesforce Platform
---

# FeedAttachment

Represents an attachment to a feed item, such as a file attachment or a link. Use FeedAttachment to add various attachments to one feed item. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FeedAttachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedattachment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`FeedEntityId`|Feed Entity ID|reference| |18| | |
|`Id`|Feed Attachment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`RecordId`|Attachment Record ID|reference| |18| | |
|`Title`|Feed Attachment Title|string| |255| | |
|`Type`|Feed Attachment Type|picklist| |40| | |
|`Value`|Feed Attachment Value|string| |1000| | |

