---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b947e8a0fa9b66640b8c9050142e95d5b81db8903f8fe261866bd4334bb7604
title: LiveChatBlockingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatblockingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatblockingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfee6ccd6831e1f0afce62372a09d0dd5c02a78b1b120910c90c4b3330177b79
products:
  - Salesforce Platform
---

# LiveChatBlockingRule

Represents a rule for blocking chat visitors’ IP addresses from starting new chats with agents. This object is available in API version 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatBlockingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatblockingrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`FromIpAddress`|From IP Address|string| |39| | |
|`Id`|Chat Blocking Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Chat Blocking Rule Name|string| |80| | |
|`OwnerType`|Owner Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ToIpAddress`|To IP Address|string| |39| | |

