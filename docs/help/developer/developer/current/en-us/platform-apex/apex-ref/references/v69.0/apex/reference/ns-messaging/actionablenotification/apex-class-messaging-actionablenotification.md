---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a5439dc07713a4c5e7b481e71ba52274cfcfff364b215fa693b64ac10a02fff
title: ActionableNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/actionablenotification/apex-class-messaging-actionablenotification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-actionablenotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 911b6aac03240d2988f208a1eb4bd4745c5f0824fb0462e0fc90b8b6b12d0f78
products:
  - Salesforce Platform
---

# ActionableNotification Class

Contains information about an actionable custom notification.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Example

This example shows how to create an ActionableNotification object by using the [`ActionableNotification.Builder`](https://developer.salesforce.com/docs/platform/apex-ref/references/actionablenotification-builder/apex-class-messaging-actionablenotification-builder.md#actionablenotificationbuilder-class) class.


```apex
Messaging.ActionableNotification notification =
new Messaging.ActionableNotification.Builder()
.withNotificationTypeId('0MLXXXXXXXXXXXX4AC')
.withActionIdentifier('testAction')
.withRecipientId('005XXXXXXXXXXXX')
.withSenderId('005XXXXXXXXXXXX')
.withTargetId('500XXXXXXXXXXXXYAI')
.withTargetPageRef('/lightning/r/Case/500XXXXXXXXXXXXYAI/view')
.build();
```

-   **[ActionableNotification Methods](#actionablenotification-methods)**  


## ActionableNotification Methods

The following are methods for `ActionableNotification`.

-   **[getActionIdentifier()](#getactionidentifier)**  


    Return the unique action identifier (API name) for the custom notification action.

-   **[getNotificationTypeId()](#getnotificationtypeid)**  


    Return the ID of the custom notification type used for the notification.

-   **[getRecipientId()](#getrecipientid)**  


    Return the user ID of the recipient of the notification.

-   **[getSenderId()](#getsenderid)**  


    Return the user ID of the sender of the notification.

-   **[getTargetId()](#gettargetid)**  


    Return the record ID for the target record of the notification.

-   **[getTargetPageRef()](#gettargetpageref)**  


    Return the `PageReference` for the navigation target of the notification.


### `getActionIdentifier()`

Return the unique action identifier (API name) for the custom notification action.

This `actionIdentifier` must belong to the action group associated with the custom notification.

#### Signature

`public String getActionIdentifier()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getNotificationTypeId()`

Return the ID of the custom notification type used for the notification.

#### Signature

`public String getNotificationTypeId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getRecipientId()`

Return the user ID of the recipient of the notification.

#### Signature

`public String getRecipientId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getSenderId()`

Return the user ID of the sender of the notification.

#### Signature

`public String getSenderId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getTargetId()`

Return the record ID for the target record of the notification.

#### Signature

`public String getTargetId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getTargetPageRef()`

Return the `PageReference` for the navigation target of the notification.

#### Signature

`public String getTargetPageRef()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

