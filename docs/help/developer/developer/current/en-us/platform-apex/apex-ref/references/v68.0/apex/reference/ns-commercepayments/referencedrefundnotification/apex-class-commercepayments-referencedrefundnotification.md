---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da80efb066818b36c056225b5ceba6fd46677ec4854ab795241a047469fcf6c7
title: ReferencedRefundNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/referencedrefundnotification/apex-class-commercepayments-referencedrefundnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-referencedrefundnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee30797bc7cdc2c33e0a092abde5f939415935c1d73ed08777a2327dd0aac799
products:
  - Salesforce Platform
---

# ReferencedRefundNotification Class

When a payment gateway sends a notification for a refund transaction, the payment gateway adapter creates the `ReferencedRefundNotification` object to store information about notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class is used with asynchronous payments. When a payment gateway sends a notification for a refund transcation, the gateway adapter creates an object of type `ReferencedRefundNotification` to populate the respective values.

The constructor of this class takes no arguments. For example:

`CommercePayments.ReferencedRefundNotification rrn = new CommercePayments.ReferencedRefundNotification();`

## Example


```apex
commercepayments.NotificationStatus notificationStatus = null;
        if (success) {
            notificationStatus = commercepayments.NotificationStatus.Success;
        } else {
            notificationStatus = commercepayments.NotificationStatus.Failed;
        }
        commercepayments.BaseNotification notification = null;
        if ('CAPTURE'.equals(eventCode)) {
            notification = new commercepayments.CaptureNotification();
        } else if ('REFUND'.equals(eventCode)) {
            notification = new commercepayments.ReferencedRefundNotification();
        }
```

-   **[ReferencedRefundNotification Methods](#referencedrefundnotification-methods)**  


## ReferencedRefundNotification Methods

The following are methods for `ReferencedRefundNotification`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the transaction amount. Can be positive, negative, or zero.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that communication for the refund notification occurred with the payment gateway.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets information or messages that the gateway returned.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets the payment gateway’s reference details.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the payment gateway’s reference number.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets the payment gateway’s result code.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets the payment gateway’s result code description.

-   **[setId(id)](#setidid)**  


    Sets the ID of a notification sent by the payment gateway.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets Salesforce result code information.

-   **[setStatus(status)](#setstatusstatus)**  


    Sets the notification status value on the notification object.


### setAmount(amount)

Sets the transaction amount. Can be positive, negative, or zero.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount to be debited or captured.


#### Return Value

Type: void

### `setGatewayAvsCode(gatewayAvsCode)`

Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

#### Signature

`public void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Used to verify

    the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.


#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the date that communication for the refund notification occurred with the payment gateway.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The date that communication happened with the gateway.


#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets information or messages that the gateway returned.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setGatewayReferenceDetails(gatewayReferenceDetails)

Sets the payment gateway’s reference details.

#### Signature

`global void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Provides information about

    the gateway communication.


#### Return Value

Type: void

### setGatewayReferenceNumber(gatewayReferenceNumber)

Sets the payment gateway’s reference number.

#### Signature

`global void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique transaction ID created by the payment gateway.


#### Return Value

Type: void

### setGatewayResultCode(gatewayResultCode)

Sets the payment gateway’s result code.

#### Signature

`global void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The gateway result code. You must map this to a Salesforce-specific result code.


#### Return Value

Type: void

### setGatewayResultCodeDescription(gatewayResultCodeDescription)

Sets the payment gateway’s result code description.

#### Signature

`global void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Description of the gateway result code. Provides additional context about the result code .


#### Return Value

Type: void

### setId(id)

Sets the ID of a notification sent by the payment gateway.

#### Signature

`global void setId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets Salesforce result code information.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**:

    Type: [SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo)

    Description of the Salesforce result code value.


#### Return Value

Type: void

### setStatus(status)

Sets the notification status value on the notification object.

#### Signature

`global void setStatus(commercepayments.NotificationStatus status)`



#### Parameters

-   **_status_**:

    Type: [NotificationStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationstatus/apex-enum-commercepayments-notificationstatus.md)

    Indicates whether the payments platform successfully received the notification from the payment gateway.


#### Return Value

Type: void

