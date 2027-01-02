---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 752370964867d232462de5c1c480201423e878cd4f5a3d2d5dbb1286a7572408
title: SaleNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/salenotification/apex-class-commercepayments-salenotification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-salenotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b1864860aca9bb6f5de336455ca9725a1b187ce3fcefa40a046a00e86647846
products:
  - Salesforce Platform
---

# SaleNotification Class

When a payment gateway sends a notification for a sale payment, the payment gateway adapter creates the `SaleNotification` object to store information about notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

`SaleNotification` is used in asynchronous payment gateway adapters. Specify the `CommercePayments` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example: `commercePayments.SaleNotification saleNotification = new commercepayments.SaleNotification();`

## Example


```apex

global commercepayments.GatewayNotificationResponse processNotification(commercepayments.PaymentGatewayNotificationContext gatewayNotificationContext) {
    commercepayments.PaymentGatewayNotificationRequest gatewayNotificationRequest = gatewayNotificationContext.getPaymentGatewayNotificationRequest();
    Blob request = gatewayNotificationRequest.getRequestBody();
    AdyenNotificationRequest notificationRequest = AdyenNotificationRequest.parse(request.toString().replace('currency', 'currencyCode'));
    List < AdyenNotificationRequest.NotificationItems > notificationItems = notificationRequest.notificationItems;
    AdyenNotificationRequest.NotificationRequestItem notificationRequestItem = notificationItems[0].NotificationRequestItem;

    Boolean success = Boolean.valueOf(notificationRequestItem.success);
    String pspReference = notificationRequestItem.pspReference;
    String eventCode = notificationRequestItem.eventCode;
    Double amount = notificationRequestItem.amount.value;
    String reason = notificationRequestItem.reason;
    Datetime eventDate = notificationRequestItem.eventDate;

    commercepayments.NotificationStatus notificationStatus = null;
    if (success) {
        notificationStatus = commercepayments.NotificationStatus.Success;
    } else {
        notificationStatus = commercepayments.NotificationStatus.Failed;
    }

    commercepayments.BaseNotification notification = null;
    if ('AUTHORISATION'.equals(eventCode) && amount > 0) {
        notification = new commercepayments.SaleNotification();
        notification.setGatewayReferenceNumber(pspReference);
    } else {
        system.debug('handling unknown event : ' + eventCode);
        commercepayments.GatewayNotificationResponse unknownEventResponse = new commercepayments.GatewayNotificationResponse();
        unknownEventResponse.setStatusCode(200);
        unknownEventResponse.setResponseBody(Blob.valueOf('[not allowed]'));
        return unknownEventResponse;
    }

    notification.setStatus(notificationStatus);
    notification.setAmount(amount / 100);
    notification.setGatewayResultCodeDescription(reason);
    notification.setGatewayDate(eventDate);

    commercepayments.NotificationSaveResult saveResult = commercepayments.NotificationClient.record(notification);

    commercepayments.GatewayNotificationResponse gnr = new commercepayments.GatewayNotificationResponse();
    if (saveResult.isSuccess()) {
        gnr.setStatusCode(200);
    } else {
        gnr.setStatusCode(400);
    }
    gnr.setResponseBody(Blob.valueOf(saveResult.toString()));
    return gnr;
}
```

-   **[SaleNotification Methods](#salenotification-methods)**  


## SaleNotification Methods

The following are methods for `SaleNotification`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the amount for the sale payment.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the sale occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the sale request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets additional data that you can use for the sale payment. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setId(id)](#setidid)**  


    Sets the ID of a notification sent by the payment gateway.

-   **[setRetryCategory(retryCategory)](#setretrycategoryretrycategory)**  


    Sets the retry category returned by the payment gateway for the failed payment.

-   **[setRetryDecision(retryDecision)](#setretrydecisionretrydecision)**  


    Sets the retry decision.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

-   **[setStatus(status)](#setstatusstatus)**  


    Sets the notification status value on the notification object.


### `setAmount(amount)`

Sets the amount for the sale payment.

#### Signature

`public void setAmount(Double amount)`



#### Parameters

-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

#### Return Value

Type: void

### `setGatewayAvsCode(gatewayAvsCode)`

Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

#### Signature

`public void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Used to verify the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.

#### Return Value

Type: void

### `setGatewayDate(gatewayDate)`

Sets the date that the sale occurred. Some gateways don’t send this value.

#### Signature

`public void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: void

### `setGatewayMessage(gatewayMessage)`

Sets error messages that the gateway returned for the sale request. Maximum length of 255 characters.

#### Signature

`public void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayReferenceDetails(gatewayReferenceDetails)`

Sets additional data that you can use for the sale payment. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

#### Signature

`public void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayReferenceNumber(gatewayReferenceNumber)`

Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

#### Signature

`public void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayResultCode(gatewayResultCode)`

Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

#### Signature

`public void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayResultCodeDescription(gatewayResultCodeDescription)`

Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

#### Signature

`public void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Description of the gateway’s result code. Use this field to learn more about why the gateway returned a certain result code.

#### Return Value

Type: void

### `setId(id)`

Sets the ID of a notification sent by the payment gateway.

#### Signature

`public void setId(String id)`



#### Parameters

-   **_id_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setRetryCategory(retryCategory)`

Sets the retry category returned by the payment gateway for the failed payment.

#### Signature

`public void setRetryCategory(commercepayments.RetryCategory retryCategory)`



#### Parameters

-   **_retryCategory_**: Type: commercepayments.[RetryCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/retrycategory/apex-enum-commercepayments-retrycategory.md) Specifies the payment failure category used to determine retry eligibility.

#### Return Value

Type: void

### `setRetryDecision(retryDecision)`

Sets the retry decision.

#### Signature

`public void setRetryDecision(commercepayments.RetryDecision retryDecision)`



#### Parameters

-   **_retryDecision_**: Type: commercepayments.[RetryDecision](https://developer.salesforce.com/docs/platform/apex-ref/references/retrydecision/apex-enum-commercepayments-retrydecision.md) Determines whether the payment operation can be retried based on the retry category.

#### Return Value

Type: void

### `setSalesforceResultCodeInfo(salesforceResultCodeInfo)`

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`public void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**: Type: commercepayments.[SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcode/apex-enum-commercepayments-salesforceresultcode.md)

#### Return Value

Type: void

### `setStatus(status)`

Sets the notification status value on the notification object.

#### Signature

`public void setStatus(commercepayments.NotificationStatus status)`



#### Parameters

-   **_status_**: Type: commercepayments.[NotificationStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationstatus/apex-enum-commercepayments-notificationstatus.md)

#### Return Value

Type: void

