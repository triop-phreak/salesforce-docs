---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 684f25c8ce59115ec4df7aba1cb6f700d079f33ed01f9c35910f1850535e9a70
title: EmailMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5165d8c614667cd6857a0a34b29f675897d27d5da8d582edfa97eb11e1757afb
products:
  - Salesforce Platform
---

# EmailMessage

Represents an email in Salesforce.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailMessage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailmessage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceStepTrackerId`|Cadence Step Tracker ID|reference| |18| | |
|`ActivityId`|Activity ID|reference| |18| | |
|`AttachmentIds`|Attachment Ids|string| |32768| | |
|`AutomationType`|Automation Type|picklist| |40| | |
|`BccAddress`|BCC Address|string| |4000| | |
|`CcAddress`|CC Address|string| |4000| | |
|`ClientThreadIdentifier`|Client Thread ID|string| |765| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailRoutingAddressId`|EmailRoutingAddress ID|reference| |18| | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`FirstLinkClickedDate`|First Link Click Date|datetime| | | | |
|`FirstOpenedDate`|First Opened|datetime| | | | |
|`FromAddress`|From Address|email| |1000| | |
|`FromId`|From ID|reference| |18| | |
|`FromName`|From Name|string| |1000| | |
|`HasAttachment`|Has Attachment|boolean| | | | |
|`HasReply`|Has Reply|boolean| | | | |
|`Headers`|Headers|textarea| |32000| | |
|`HtmlBody`|HTML Body|textarea| |131072| | |
|`Id`|Email Message ID|id| |18| | |
|`Incoming`|Is Incoming|boolean| | | | |
|`IsBounced`|Bounced?|boolean| | | | |
|`IsClientManaged`|Is Client Managed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExternallyVisible`|Is Externally Visible|boolean| | | | |
|`IsLinkClicked`|Is Link Clicked|boolean| | | | |
|`IsLinkTracked`|Is Link Tracked|boolean| | | | |
|`IsOpened`|Opened?|boolean| | | | |
|`IsTracked`|Is Tracked|boolean| | | | |
|`LastLinkClickedDate`|Last Link Click Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastOpenedDate`|Last Opened|datetime| | | | |
|`MessageDate`|Message Date|datetime| | | | |
|`MessageIdentifier`|Message ID|string| |765| | |
|`Name`|Email Message Name|string| |255| | |
|`ParentId`|Case ID|reference| |18| | |
|`RelatedToId`|Related To ID|reference| |18| | |
|`ReplyToEmailMessageId`|Email Message ID|reference| |18| | |
|`Source`|Email Source|picklist| |40| | |
|`Status`|Status|picklist| |40| | |
|`Subject`|Subject|string| |3000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TextBody`|Text Body|textarea| |131072| | |
|`ThreadIdentifier`|Thread ID|string| |765| | |
|`ToAddress`|To Address|string| |4000| | |
|`ValidatedFromAddress`|From|picklist| |255| | |

