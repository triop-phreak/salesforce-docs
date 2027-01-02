---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13ff0f66e273231ed77796cafc90f1bd0639875dd31c48d7f29844a1f81a66fb
title: ReplyEmailSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-replyemailsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-replyemailsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5544e3fc246466605e96f8401dbd769536707139c041ceefdf55a6df94b8bf74
products:
  - Salesforce Platform
---

# ReplyEmailSettings

Represents a reply mail management configuration, which is used to configure emails that are received by an email sending domain. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReplyEmailSettings](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_replyemailsettings.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AutoReplyMessage`|Auto Reply Message Value|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`DomainName`|Domain Name Value|string| |255| | |
|`FwdEmailAddress`|Fwd Email Address Value|string| |254| | |
|`Id`|Generic Reply Email Setting Result ID|id| |18| | |
|`IsAutoReplyEnabled`|AutoReply Enabled Value|boolean| | | | |
|`IsDeleteAutoRepliesEnabled`|Delete AutoReplies Enabled Value|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEmailForwardingEnabled`|Email Forwarding Enabled Value|boolean| | | | |
|`IsUnsubscribeManualRequestsEnabled`|Unsubscribe Manual Requests Enabled Value|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnsubscribeTerms`|Unsubscribe Terms Value|string| |255| | |

