---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10f55e64fbbafff0f673f2c8d8c7fab852d3cbf70811d70f316065a95f8821ba
title: NotificationClient Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/notificationclient/apex-class-commercepayments-notificationclient.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-notificationclient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 544233855d68e8877a877c29d7e77cbfa6228d2d78e4d260da4b8be71e92bd20
products:
  - Salesforce Platform
---

# NotificationClient Class

Communicates with the payment platform regarding the gateway’s notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Specify the `CommercePayments` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example:

`CommercePayments.NotificationClient ntc = new CommercePayments.NotificationClient();`

This class is used in asynchronous payment gateway adapters. The notification client contains API for communicating with the payments platform regarding the gateway’s notification. When the gateway sends a notification, the gateway adapter invokes the `record` method in `NotificationClient` to request that the platform updates notification details.

## Example

The `NotificationSaveResult` class creates a saveResult object to store the result of the save request made to the payment gateway.

`commercepayments.NotificationSaveResult saveResult = commercepayments.NotificationClient.record(notification);`

-   **[NotificationClient Methods](#notificationclient-methods)**  


## NotificationClient Methods

The following are methods for `NotificationClient`.

-   **[record(notification)](#recordnotification)**  


    Stores the results of a notification request.


### record(notification)

Stores the results of a notification request.

#### Signature

`global static commercepayments.NotificationSaveResult record(commercepayments.BaseNotification notification)`



#### Parameters

-   **_notification_**:

    [Type: BaseNotification](https://developer.salesforce.com/docs/platform/apex-ref/references/basenotification/apex-class-commercepayments-basenotification.md#basenotification-class)


#### Return Value

Type: [NotificationSaveResult](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationsaveresult/apex-class-commercepayments-notificationsaveresult.md#notificationsaveresult-class)

