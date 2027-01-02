---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7af784de79634023e813aa43025eac6c9989c758c8f5cd905602f325d8a9d953
title: UserConfigTransferButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userconfigtransferbutton.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userconfigtransferbutton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fd52cce3d7789b867510bbf1f935374401d733df18dd10452e59cb2faf9ea73
products:
  - Salesforce Platform
---

# UserConfigTransferButton

Represents the association between a Chat configuration and a live chat button. This association allows users associated with a specific configuration to transfer chats to a button queue.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserConfigTransferButton](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userconfigtransferbutton.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|UserConfigTransferButton ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LiveChatButtonId`|Chat Button ID|reference| |18| | |
|`LiveChatUserConfigId`|Chat Agent Configuration ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

