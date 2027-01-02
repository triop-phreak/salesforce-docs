---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 413731b4fdf0eb23a5a69dd14c291f49ac32abf9ae8bae59343c67e275c2237d
title: Custom Notification Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-custom-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/actions-obj-custom-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 593229b22c6093f7328508f0037fb7f5b8008c5e9f964473e86b63966460178f
products:
  - Mobile App
---

# Custom Notification Actions

Send custom notifications to recipients via desktop or mobile channels.

Before you send a custom notification, you must first create a notification type.

**important:** In orgs created in Winter '21 or later, the Send Custom Notifications user permission is required to trigger the Send Custom Notification action in [flows that run in user context](https://help.salesforce.com/articleView?id=flow_distribute_context.htm&type=5), REST API calls, and Apex callouts.

The Send Custom Notifications user permission isn't required to trigger the Send Custom Notification action in processes or flows that run in system context.

This object is available in API version 46.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/customNotificationAction`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`actionGroup`|string|Optional. Action group for custom notification type. This makes the mobile push notifications actionable.|
|`customNotifTypeId`|reference|Required. The ID of the Custom Notification Type being used for the notification.|
|`recipientIds`|reference|Required. The ID of the recipient or recipient type. Valid values are: `UserId` (sent to this user if active), `AccountId` (sent to all active Account Team members; requires account teams enabled), `OpportunityId` (sent to all active Opportunity Team members; requires team selling enabled), `GroupId` (sent to all active group members), or `QueueId` (sent to all active queue members). Values can be combined in a list up to 500 values.|
|`senderId`|reference|Optional. The User ID of the sender of the notification.|
|`title`|string|Required. The title of the notification, as seen by recipients. Maximum characters: 250. The content of mobile push notifications depends on the content push notification setting.|
|`body`|string|Required. The body of the notification, as seen by recipients. Maximum characters: 750. The content of mobile push notifications depends on the content push notification setting.|
|`targetId`|reference|Optional. The Record ID for the target record of the notification. You must specify either a `targetID` or a `targetPageRef`.|
|`targetPageRef`|string|Optional. The `PageReference` for the navigation target of the notification. To see how to specify the target using JSON, see [pageReference](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm). You must specify either a `targetID` or a `targetPageRef`.|

## Usage

GET

The following example shows how to get information about the custom notification action type:

```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v46.0/actions/standard/customNotificationAction"
```

POST

The following example shows how to create a custom notification action:

```nolang
curl --include --request POST \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
--data '{ "inputs" :
  [
  {
    "customNotifTypeId" : "0MLR0000000008eOAA",
    "recipientIds" : ["005R0000000LSqtIAG"],
    "title" : "Custom Notification",
    "body" : "This is a custom notification.",
    "targetId" : "001R0000003fSUDIA2"
  }
  ]
}' \
"https://instance.salesforce.com/services/data/v46.0/actions/standard/customNotificationAction"
```

The response is:

```nolang
[
   {
      "actionName" : "customNotificationAction",
      "errors" : null,
      "isSuccess" : true,
      "outputValues" : {
         "SuccessMessage" : "Your custom notification is processed successfully."
      }
   }
]
```

