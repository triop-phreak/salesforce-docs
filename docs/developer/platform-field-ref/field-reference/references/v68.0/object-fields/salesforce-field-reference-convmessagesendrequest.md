---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0ef095700d2fc8da5f5d1cb7745ed943429fb15aab7f760512051ac022180ae
title: ConvMessageSendRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-convmessagesendrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-convmessagesendrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b9cbd3843b9f0c26301f381a61851764cf587972e33380422d0fbf46279750
products:
  - Salesforce Platform
---

# ConvMessageSendRequest

Represents a request to send a template-based messaging component to a series of messaging users in an enhanced messaging channel or Messaging for In-App. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConvMessageSendRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_convmessagesendrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllowExistingSessionStatus`|Send Condition|picklist| |255| | |
|`CommSubscriptionId`|Communication Subscription ID|reference| |18| | |
|`CompletedDate`|Completed Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FailedMessageCount`|Failed Message Count|int|9| | | |
|`FailedMessageErrorReasons`|Failed Message Error Reasons|textarea| |700| | |
|`FailedMessageIdentifiers`|Failed Message Identifiers|textarea| |4000| | |
|`FailedMeuPlatformKeys`|Failed Message Platform Keys|textarea| |8000| | |
|`Id`|Conversation Message Send Request ID|id| |18| | |
|`InProgressMessageCount`|In Progress Message Count|int|9| | | |
|`InProgressMessageIdentifiers`|In Progress Message Identifiers|string| |255| | |
|`InProgressMessagingEndUserIds`|In Progress Messaging User Ids|string| |255| | |
|`InProgressMessagingSessionIds`|In Progress Messaging Session Ids|string| |255| | |
|`InProgressMeuPlatformKeys`|In Progress Messaging Session Platform Keys|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessageDefinition`|Message Definition|string| |255| | |
|`MessageDefinitionParameters`|Message Definition Parameters|textarea| |8000| | |
|`Name`|Conversation Message Send Request Name|string| |255| | |
|`PendingMessageCount`|Pending Message Count|int|9| | | |
|`PendingMessageIdentifiers`|Pending Message Identifiers|textarea| |4000| | |
|`PendingMessagingEndUserIds`|Pending Messaging User Ids|textarea| |4000| | |
|`PendingMeuPlatformKeys`|Pending Messaging User Platform Keys|textarea| |8000| | |
|`RequestConsentType`|Consent Type|picklist| |255| | |
|`RequestStatus`|Send Status|picklist| |255| | |
|`RequestType`|Send Message Type|picklist| |255| | |
|`SessionLongevityPreference`|Messaging Session Longevity|picklist| |255| | |
|`ShouldEnforceChannelConsent`|Enforce Channel Consent|boolean| | | | |
|`SuccessMessageCount`|Success Message Count|int|9| | | |
|`SuccessMessageIdentifiers`|Success Message Identifiers|textarea| |4000| | |
|`SuccessMeuPlatformKeys`|Success Message Platform Keys|textarea| |8000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalMessageCount`|Total Message Count|int|9| | | |

