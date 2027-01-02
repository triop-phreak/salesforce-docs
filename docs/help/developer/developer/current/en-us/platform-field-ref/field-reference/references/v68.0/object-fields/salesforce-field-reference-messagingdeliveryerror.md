---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fb7e03e166a21746b9296e7ccccf87a1e692a73a7bf22920dfa862163263feb
title: MessagingDeliveryError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingdeliveryerror.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingdeliveryerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 031178946829d9aa3420c58327d3b90844575db4132cdf80d0ca65484a3c8383
products:
  - Salesforce Platform
---

# MessagingDeliveryError

Represents a log of triggered outbound failures to verify when a triggered outbound has failed. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingDeliveryError](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingdeliveryerror.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |36| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Date|datetime| | | | |
|`DestinationPhoneNumber`|Recipient Phone|string| |64| | |
|`FailureReason`|Error|textarea| |65536| | |
|`FlowEntity`|Source Record ID|string| |18| | |
|`FullMessage`|Message|textarea| |65536| | |
|`Id`|Messaging Delivery Error ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`MessagingEndUserId`|Messaging User ID|reference| |18| | |
|`MessagingTemplateId`|Messaging Template ID|reference| |18| | |
|`Name`|Messaging Delivery Error Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

