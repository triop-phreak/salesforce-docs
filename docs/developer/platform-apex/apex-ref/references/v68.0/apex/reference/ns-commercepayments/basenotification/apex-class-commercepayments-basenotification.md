---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 819b49064c9b1bca4640b395bc1fb97fffbeff75e2297504a20c21d7f5cd446c
title: BaseNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/basenotification/apex-class-commercepayments-basenotification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-basenotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 792833cbb392e3e4dc4de65cf5dc424461bcc1e67da60498f2eee61a4b345b4d
products:
  - Salesforce Platform
---

# BaseNotification Class

Abstract class for storing notification information sent from payment gateways.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

An abstract class that contains the common fields from payment gateways. `BaseNotification` can’t be instantiated on its own.

The constructor of this class takes no arguments. For example:

`CommercePayments.BaseNotification bnt = new CommercePayments.BaseNotification();`

## Example


```apex
commercepayments.BaseNotification notification = null;
        if ('CAPTURE'.equals(eventCode)) {
            notification = new commercepayments.CaptureNotification();
        } else if ('REFUND'.equals(eventCode)) {
            notification = new commercepayments.ReferencedRefundNotification();
        }
```

-   **[BaseNotification Methods](#basenotification-methods)**  


## BaseNotification Methods

The following are methods for `BaseNotification`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the transaction amount. Must be a non-negative value.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the notification occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the notification request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets the payment gateway’s reference details.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the payment gateway’s reference number.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setId(id)](#setidid)**  


    Sets the ID of the notification sent by the gateway.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the information about the Salesforce-specific result code used to match a result code from a payment gateway.

-   **[setStatus(status)](#setstatusstatus)**  


    Sets the status of the notification sent by the gateway.


### setAmount(amount)

Sets the transaction amount. Must be a non-negative value.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount of the transaction.


#### Return Value

Type: void

### `setGatewayAvsCode(gatewayAvsCode)`

Sets the AVS (address verification system) result code that the gateway returned. Maximum length of 64 characters.

#### Signature

`public void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Used to verify the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.


#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the date that the notification occurred. Some gateways don’t send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The date that the notification occurred.


#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the notification request. Maximum length of 255 characters.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The message that the gateway returned with the notification request. Contains additional information about the notification.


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

Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

#### Signature

`global void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Gateway-specific result code.

    Must be used to map a Salesforce-specific result code.


#### Return Value

Type: void

### setGatewayResultCodeDescription(gatewayResultCodeDescription)

Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

#### Signature

`global void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Provides additional information about

    the result code and why the gateway returned the code. Descriptions vary between different gateways.


#### Return Value

Type: void

### setId(id)

Sets the ID of the notification sent by the gateway.

#### Signature

`global void setId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the information about the Salesforce-specific result code used to match a result code from a payment gateway.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**:

    Type: [commercepayments.SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo)

    Payment gateways have many response codes

    for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.


#### Return Value

Type: void

### setStatus(status)

Sets the status of the notification sent by the gateway.

#### Signature

`global void setStatus(commercepayments.NotificationStatus status)`



#### Parameters

-   **_status_**:

    Type: [commercepayments.NotificationStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationstatus/apex-enum-commercepayments-notificationstatus.md)

    Shows

    whether the payments platform successfully received the notification from the gateway.


#### Return Value

Type: void

