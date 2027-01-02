---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20050bb0cc862d2c9a7631d95dfdaa39f101ab7f32189ce283286b56815c12f7
title: NotificationSaveResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/notificationsaveresult/apex-class-commercepayments-notificationsaveresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-notificationsaveresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15c0e42b520ec087db4a33f3d77e44ed9665512395018d1fca31ffb8e648eb74
products:
  - Salesforce Platform
---

# NotificationSaveResult Class

Contains the result of the payment platform’s attempt to record data from the gateway’s notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class is used with asynchronous payments. It is the return type of the `NotificiationClient.record` operation and contains the result of the payment platform’s attempt to save notification details.

The constructor of this class takes no arguments. For example:

`CommercePayments.NotificationSaveResult nsr = new CommercePayments.NotificationSaveResult();`

## Example

`commercepayments.NotificationSaveResult saveResult = commercepayments.NotificationClient.record(notification);`

-   **[NotificationSaveResult Methods](#notificationsaveresult-methods)**  


## NotificationSaveResult Methods

The following are methods for `NotificationSaveResult`.

-   **[getErrorMessage()](#geterrormessage)**  


    Gets the error message, if any, from the payment platform regarding its attempt to save the notification sent from the payment gateway.

-   **[getStatusCode()](#getstatuscode)**  


    Gets the status code from the payment platform’s attempt to save the notification sent from the payment gateway.

-   **[isSuccess()](#issuccess)**  


    Gets the status of whether the payment platform successfully saved the notification sent from the payment gateway.


### getErrorMessage()

Gets the error message, if any, from the payment platform regarding its attempt to save the notification sent from the payment gateway.

#### Signature

`global String getErrorMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStatusCode()

Gets the status code from the payment platform’s attempt to save the notification sent from the payment gateway.

#### Signature

`global Integer getStatusCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### isSuccess()

Gets the status of whether the payment platform successfully saved the notification sent from the payment gateway.

#### Signature

`global Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

