---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e7e4ea3aa91b7a1c021a8c893693c71d939b0306d0b1297529aba15b1eb2662
title: LiveChatVisitor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatvisitor.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatvisitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e41ad9efbdc7c596944c9b011e7a103bf44e92efa807364addd8bc535bddebba
products:
  - Salesforce Platform
---

# LiveChatVisitor

Represents a website visitor who has started or tried to start a chat session. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatVisitor](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatvisitor.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Chat Visitor ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Chat Visitor Name|string| |255| | |
|`SessionKey`|Session Key|string| |200| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

