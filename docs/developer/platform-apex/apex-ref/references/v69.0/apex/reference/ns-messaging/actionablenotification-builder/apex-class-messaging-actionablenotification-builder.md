---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f72d09e5232dc8654694f5e6f30a7191af1d19022926c2a6cddd1c339bb3b716
title: ActionableNotification.Builder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/actionablenotification-builder/apex-class-messaging-actionablenotification-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-actionablenotification-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1a228a6a2fb00dfe43a9eaac51e5fd8d672c5b2c1262dff9eaf1df29d35703
products:
  - Salesforce Platform
---

# ActionableNotification.Builder Class

Contains methods to build an instance of the `Messaging.ActionableNotification` class, which is used to configure actionable notifications for mobile devices.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Example

See the example for the [`Messaging.ActionableNotification` class](https://developer.salesforce.com/docs/platform/apex-ref/references/actionablenotification/apex-class-messaging-actionablenotification.md#actionablenotification-class).

-   **[ActionableNotification.Builder Methods](#actionablenotificationbuilder-methods)**  


## ActionableNotification.Builder Methods

The following are methods for `ActionableNotification.Builder`.

-   **[build()](#build)**  


    Returns an instance of the `Messaging.ActionableNotification` class.

-   **[withActionIdentifier(actionIdentifier)](#withactionidentifieractionidentifier)**  


    Sets the unique action identifier (API name) for the custom notification action.

-   **[withNotificationTypeId(notificationTypeId)](#withnotificationtypeidnotificationtypeid)**  


    Sets the ID of the custom notification type.

-   **[withRecipientId(recipientId)](#withrecipientidrecipientid)**  


    Sets the user ID of the custom notification recipient.

-   **[withSenderId(senderId)](#withsenderidsenderid)**  


    Sets the sender of the custom notification.

-   **[withTargetId(targetId)](#withtargetidtargetid)**  


    Sets the record ID for the target record of the notification.

-   **[withTargetPageRef(targetPageRef)](#withtargetpagereftargetpageref)**  


    The PageReference for the navigation target of the notification.


### `build()`

Returns an instance of the `Messaging.ActionableNotification` class.

#### Signature

`public Messaging.ActionableNotification build()`



#### Return Value

Type: [Messaging.ActionableNotification](https://developer.salesforce.com/docs/platform/apex-ref/references/actionablenotification/apex-class-messaging-actionablenotification.md#actionablenotification-class)

### `withActionIdentifier(actionIdentifier)`

Sets the unique action identifier (API name) for the custom notification action.

#### Signature

This `actionIdentifier` must belong to the action group associated with the custom notification.

`public Messaging.ActionableNotification.Builder withActionIdentifier(String actionIdentifier)`



#### Parameters

-   **_actionIdentifier_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The API name of the action.


#### Return Value

Type: [Messaging.ActionableNotification.Builder](#actionablenotificationbuilder-class)

### `withNotificationTypeId(notificationTypeId)`

Sets the ID of the custom notification type.

#### Signature

`public Messaging.ActionableNotification.Builder withNotificationTypeId(String notificationTypeId)`



#### Parameters

-   **_notificationTypeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the custom notification type being used for the notification. A notification type is required to send a custom notification.


#### Return Value

Type: [Messaging.ActionableNotification.Builder](#actionablenotificationbuilder-class)

### `withRecipientId(recipientId)`

Sets the user ID of the custom notification recipient.

#### Signature

`public Messaging.ActionableNotification.Builder withRecipientId(String recipientId)`



#### Parameters

-   **_recipientId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user ID of the notification recipient.


#### Return Value

Type: [Messaging.ActionableNotification.Builder](#actionablenotificationbuilder-class)

### `withSenderId(senderId)`

Sets the sender of the custom notification.

#### Signature

`public Messaging.ActionableNotification.Builder withSenderId(String senderId)`



#### Parameters

-   **_senderId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user ID of the sender of the notification. Setting a sender is optional.


#### Return Value

Type: [Messaging.ActionableNotification.Builder](#actionablenotificationbuilder-class)

### `withTargetId(targetId)`

Sets the record ID for the target record of the notification.

#### Signature

You must specify either a `targetID` or a `targetPageRef`.

`public Messaging.ActionableNotification.Builder withTargetId(String targetId)`



#### Parameters

-   **_targetId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the target record.


#### Return Value

Type: [Messaging.ActionableNotification.Builder](#actionablenotificationbuilder-class)

### `withTargetPageRef(targetPageRef)`

The PageReference for the navigation target of the notification.

#### Signature

You must specify either a `targetID` or a `targetPageRef`.

`public Messaging.ActionableNotification.Builder withTargetPageRef(String targetPageRef)`



#### Parameters

-   **_targetPageRef_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The target page reference as a URL string, for example `'/lightning/r/Case/500XXXXXXXXXXXXYAI/view'`. For more examples, see pageReference Types.


#### Return Value

Type: [Messaging.ActionableNotification.Builder](#actionablenotificationbuilder-class)

