---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7b84633d8e1378e74ae076d8ac3e5316ae5a139b6a56f1aff8b86892685b766
title: SenderEmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-senderemailaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-senderemailaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 470dbf9d47d24200042e382f52050eb0a2a586457837f48fbdc40b68532814e6
products:
  - Salesforce Platform
---

# SenderEmailAddress

Represents a From address in a marketing email. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SenderEmailAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_senderemailaddress.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AutoReplyMessage`|Auto Reply Message|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DisplayName`|Display Name|string| |40| | |
|`EmailDomainKeyId`|Email Domain Key ID|reference| |18| | |
|`FwdEmailAddress`|Fwd Email Address|string| |255| | |
|`Id`|Sender Email Address ID|id| |18| | |
|`IncomingMessagingSettingCode`|Incoming Messaging Setting Code|int|9| | | |
|`IsAgentConversationalActive`|Is Agent Conversational Active|boolean| | | | |
|`IsAutoReplyEnabled`|Is Auto Reply Enabled|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMceShared`|Is MCE Shared|boolean| | | | |
|`IsOutboundMessagingActive`|Is Outbound Messaging Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SendDefinitionKey`|Send Definition Key|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Username`|Username|string| |255| | |

## SenderEmailAddressShare

Sharing for SenderEmailAddress.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

