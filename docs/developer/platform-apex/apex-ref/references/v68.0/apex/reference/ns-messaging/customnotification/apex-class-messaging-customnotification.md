---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d2087a4402a61b43e08b98a6d9d26f61952c8d8b3e7d2f56432e52fbb02e4b1
title: CustomNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/customnotification/apex-class-messaging-customnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-customnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90d3919896307558c34f9ede1b4199689cb1d5af2d0e5ec964d9a33477644b81
products:
  - Salesforce Platform
---

# CustomNotification Class

`CustomNotification` is used to create, configure, and send custom notifications from Apex code.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

`CustomNotification` allows two approaches to creating and configuring a custom notification.

-   Create an instance with the default constructor, and then set notification attributes using the various setter methods.
-   Create an instance and configure notification parameters at the same time using the parameterized constructor.

Once the custom notification is configured, call [`send()`](#sendusers) to send the notification.

**Notification Target**

The _notification target_ is used by the receiving client application to navigate to an appropriate record or page when a user responds to a notification. For example, when a user is notified that a record was updated, responding to the notification can open the relevant record.

You must specify a target for a notification. The target can be specified using either the `targetID` or the `targetPageRef` attribute. Neither attribute is required, but if both are omitted, `send()` throws an exception. If there’s no natural target for a notification, set the `targetID` to a dummy value, such as `000000000000000AAA`. A dummy value prevents the exception, and also prevents automatic navigation when responding to the notification in the client app.

You can set both `targetID` and `targetPageRef` in the same notification. The client app that receives the notification determines which target, if any, to use when responding to the notification.

**important:** Before Winter ’21 you could set only a target record (`targetID`) for a notification. Most client applications expect to find a `targetID` in the notification payload. If you can’t update a client app to handle notifications that include only a `targetPageRef`, set the `targetID` to a dummy value.

**Execution Context and Notification Permissions**

By default, Apex code executes in user mode, which means that user permissions on objects and field-level security are respected. A user cannot run code that tries to access fields or objects that are hidden from the user. Therefore, to send notifications with `CustomNotification`, you must have the Send Custom Notifications user permission. If you don’t have the required permission, the `send()` method fails.

## Example

This example Apex class provides a static method for sending a custom notification to a recipient list. Call this method from a trigger, flow, or wherever you want to send a custom notification from Apex.


```apex
public without sharing class CustomNotificationFromApex {
    public static void notifyUsers(Set<String> recipientsIds, String targetId, String actionGroupId) {
        // Get the Id for our custom notification type
        CustomNotificationType notificationType = 
            [SELECT Id, DeveloperName 
             FROM CustomNotificationType 
             WHERE DeveloperName='Custom_Notification' 
             WITH USER_MODE
             LIMIT 1];

        // Create a new custom notification
        Messaging.CustomNotification notification = new Messaging.CustomNotification();

        // Set the contents for the notification
        notification.setTitle('Apex Custom Notification');
        notification.setBody('The notifications are coming from INSIDE the Apex!');

        // Set the notification type and target
        notification.setNotificationTypeId(notificationType.Id);
        notification.setTargetId(targetId);

        // Set the Action Group (This makes the notification actionable)
        if (String.isNotBlank(actionGroupId)) {
            notification.setActionGroupId(actionGroupId);
        }

        // Actually send the notification
        try {
            notification.send(recipientsIds);
        }
        catch (Exception e) {
            System.debug('Problem sending notification: ' + e.getMessage());
        }
    }
}
```

**note:** This example uses a custom notification type with the `DeveloperName` (API name) `Custom_Notification`. You can create a custom notification type using [Notification Builder in Setup](https://help.salesforce.com/s/articleView?id=platform.notif_builder.htm) or [Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_customnotificationtype.htm). Then, use your notification type’s `DeveloperName` (API name) in the query to find the ID of the notification type.

[`CustomNotification.send()`](#sendusers) can throw an exception, which is handled minimally in this example. Add more substantial error handling to code you plan to use in production.

-   **[CustomNotification Constructors](#customnotification-constructors)**  

-   **[CustomNotification Methods](#customnotification-methods)**  


**See Also**  


-   [Salesforce Help: Send Custom Notifications](https://help.salesforce.com/articleView?id=notif_builder_custom.htm)
-   [Actions Developer Guide: Custom Notification Actions](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_custom_notification.htm)
-   [Metadata API Developer Guide: CustomNotificationType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customnotificationtype.htm)

## CustomNotification Constructors

The following are constructors for `CustomNotification`.

-   **[CustomNotification()](#customnotification)**  


    Creates a new instance of the `Messaging.CustomNotification` class.

-   **[CustomNotification(typeId, sender, title, body, targetId, targetPageRef)](#customnotificationtypeid-sender-title-body-targetid-targetpageref)**  


    Creates an instance of the `Messaging.CustomNotification` class using the specified parameters. When you use this constructor, you don’t need to call the various setter methods to define the custom notification attributes.


### CustomNotification()

Creates a new instance of the `Messaging.CustomNotification` class.

#### Signature

`public CustomNotification()`



### CustomNotification(typeId, sender, title, body, targetId, targetPageRef)

Creates an instance of the `Messaging.CustomNotification` class using the specified parameters. When you use this constructor, you don’t need to call the various setter methods to define the custom notification attributes.

#### Signature

`public CustomNotification(String typeId, String sender, String title, String body, String targetId, String targetPageRef)`



#### Parameters

-   **_typeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the Custom Notification Type being used for the notification.

-   **_sender_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The User ID of the sender of the notification.

-   **_title_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The title of the notification. Maximum characters: 250.

-   **_body_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The body of the notification. Maximum characters: 750.

-   **_targetId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The Record ID for the target record of the notification.

    You must specify either a `targetID` or a `targetPageRef`. See [Custom Notification Usage](#usage).

-   **_targetPageRef_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The `PageReference` for the navigation target of the notification. To see how to specify the target using JSON, see [pageReference Types](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm).

    You must specify either a `targetID` or a `targetPageRe`. See [Custom Notification Usage](#usage).


#### Usage

A client may see a truncated notification title or body depending on the delivery channel or app, and how the Connect API notification parameters are configured. For more information on the `trimMessages` query parameter, see [Notification ](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_notifications_list.htm).

## CustomNotification Methods

The following are methods for `CustomNotification`.

-   **[send(users)](#sendusers)**  


    Sends a custom notification to the specified users.

-   **[setNotificationTypeId(id)](#setnotificationtypeidid)**  


    Sets the type of the custom notification.

-   **[setTitle(title)](#settitletitle)**  


    Sets the title of the custom notification.

-   **[setBody(body)](#setbodybody)**  


    Sets the body of the custom notification.

-   **[setSenderId(id)](#setsenderidid)**  


    Sets the sender of the custom notification.

-   **[setTargetId(targetId)](#settargetidtargetid)**  


    Sets the target record of the custom notification.

-   **[setTargetPageRef(pageRef)](#settargetpagerefpageref)**  


    Sets the target page of the custom notification.


### send(users)

Sends a custom notification to the specified users.

#### Signature

`public void send(Set<String> users)`



#### Parameters

-   **_users_**:

    Type: [Set](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md#set-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> Required.

    A set of recipient IDs. Each recipient ID corresponds to a recipient or recipient type that the notification should be sent to. Valid recipient or recipient type values are:

    -   `UserId` — The notification is sent to this user, if this user is active.
    -   `AccountId` — The notification is sent to all active users who are members of this account’s Account Team.

        **note:** This recipient type is valid if account teams are enabled for your org.

    -   `OpportunityId` — The notification is sent to all active users who are members of this opportunity’s Opportunity Team.

        **note:** This recipient type is valid if team selling is enabled for your org.

    -   `GroupId` — The notification is sent to all active users who are members of this group.
    -   `QueueId` — The notification is sent to all active users who are members of this queue.
    Values can be combined in a set, up to the maximum of 500 values.


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

### setNotificationTypeId(id)

Sets the type of the custom notification.

#### Signature

`public void setNotificationTypeId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the Custom Notification Type being used for the notification. A notification type is required to send a custom notification. See [Custom Notification Usage](#usage).


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

### setTitle(title)

Sets the title of the custom notification.

#### Signature

`public void setTitle(String title)`



#### Parameters

-   **_title_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The title of the notification, as it will be seen by recipients. Maximum characters: 250. A title is required to send a custom notification. See [Custom Notification Usage](#usage).


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

### setBody(body)

Sets the body of the custom notification.

#### Signature

`public void setBody(String body)`



#### Parameters

-   **_body_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The body of the notification, as it will be seen by recipients. Maximum characters: 750. A body is required to send a custom notification. See [Custom Notification Usage](#usage).


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

### setSenderId(id)

Sets the sender of the custom notification.

#### Signature

`public void setSenderId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The User ID of the sender of the notification. Setting a sender is optional. See [Custom Notification Usage](#usage).


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

### setTargetId(targetId)

Sets the target record of the custom notification.

#### Signature

`public void setTargetId(String targetId)`



#### Parameters

-   **_targetId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The Record ID for the target record of the notification. Either a `targetID` or a `targetPageRef` is required to send a custom notification. See [Custom Notification Usage](#usage).


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

### setTargetPageRef(pageRef)

Sets the target page of the custom notification.

#### Signature

`public void setTargetPageRef(String pageRef)`



#### Parameters

-   **_pageRef_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The `PageReference` for the navigation target of the notification. Either a `targetID` or a `targetPageRef` is required to send a custom notification. See [Custom Notification Usage](#usage).


#### Return Value

Type: void

#### Example

See the [Custom Notification Example](#example).

