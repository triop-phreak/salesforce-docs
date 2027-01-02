---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e9edf36a0f0388da1a6eb97aa683ef66623ec12cbabd0e7c232b69076ae367d
title: Live Message Notification Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-live-message-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-live-message-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a61e2684e9885905f17f5f0fe2bd62d9fe58270aab758ecde9035d15e0b29324
products:
  - Salesforce Platform
---

# Live Message Notification Actions

Use messaging templates to send notifications to users over communication channels, such as SMS, WhatsApp, and Facebook Messenger, when certain conditions are met.

This action is available in API version 43.0 and later.

For more information about using Live Message Notification actions in flows, see [Create Flows to Send Automatic Message Notifications](https://help.salesforce.com/HTViewHelpDoc?id=service.livemessage_automatic_notifications_flows.htm&type=5) in Salesforce Help.

## Special Access Rules

To access Live Message Notification action for Surveys, you must have the Feedback Management Starter or Growth license and Salesforce org enabled with a default community.

## Supported REST HTTP Methods

**URI:** `/services/data/v43.0/actions/standard/liveMessageNotification`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`channelDeveloperName`|string|Required. The unique name of the messaging channel that's used to send the messaging notification.|
|`contextRecordId`|ID|The entity ID of the sObject that's used as the context for the merge field in a messaging template. To resolve a merge field, the `contextRecordId` input property is required.|
|`conversationBroadcastId`|ID|The entity ID of the sObject that links all the messages within a broadcast.|
|`recipientPhone`|string|The destination phone number that the message is sent to. If the messaging channel type is SMS and the `recipientRecordId` input property isn't a messaging user, then the `recipientPhone` input property is required.|
|`recipientRecordId`|ID|Required. The `MessagingEndUserId` property or the Record ID associated with a recipient phone number, to send the message notification.|
|`surveyDeveloperName`|string|The API name of the survey that's sent in the message. Available in API version 57.0 and later. This input property is applicable to Surveys only.|
|`templateDeveloperName`|string|Required. The unique name of the messaging template that's used to generate the message.|
|`triggeredOutboundTypeEnum`|picklist|The type of triggered outbound message: `Standard` or `Broadcast`.|

## Outputs

None.

## Example

**GET**

The following example shows how to get information about the Live Message Notification action type:

```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v43.0/actions/standard/liveMessageNotification"
```

**POST**

Here's an example request for the Live Message Notification action:

```nolang
{
   "inputs":[{
      "templateDeveloperName":"MessageQ3Template",
      "channelDeveloperName":"MessageQ3Template",
      "contextRecordId":"003RO00000480RvYAM",
      "recipientRecordId":"0PARM000000GJzo4AG"
   }]
}
```

Here's an example response for the Live Message Notification action:

```nolang
[
   {
      "actionName" : "liveMessageNotification",
      "errors" : null,
      "isSuccess" : true,
      "outputValues" : null
   }
]
```

