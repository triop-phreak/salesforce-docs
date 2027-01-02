---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fec79b3f1a9a4fea24f3690fdfec5c3db3353adc64020bbeaced1ec77de025c0
title: CaptureNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/capturenotification/apex-class-commercepayments-capturenotification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-capturenotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da81a778dfc52a80ec0c6cc0257bb8f8312e6ffb1b022bacbc79e434b101e91b
products:
  - Salesforce Platform
---

# CaptureNotification Class

When a payment gateway sends a notification for a capture transaction, the payment gateway adapter creates the `CaptureNotification` object to store information about the notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

`CaptureNotification` is used in asynchronous payment gateway adapters.

Specify the `CommercePayments` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example:

`CommercePayments.CaptureNotification crn = new CommercePayments.CaptureNotification();`

## Example


```apex
commercepayments.BaseNotification notification = null;
        if ('CAPTURE'.equals(eventCode)) {
            notification = new commercepayments.CaptureNotification();
        } else if ('REFUND'.equals(eventCode)) {
            notification = new commercepayments.ReferencedRefundNotification();
        }
```

-   **[CaptureNotification Methods](#capturenotification-methods)**  


## CaptureNotification Methods

The following are methods for `CaptureNotification`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the transaction amount. Must be a non-negative value.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the transaction occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the payment request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets additional data that you can use for subsequent transactions. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a gateway returned. Maximum length of 1000 characters.

-   **[setId(id)](#setidid)**  


    Sets the ID of a notification sent by the payment gateway.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

-   **[setStatus(status)](#setstatusstatus)**  


    Sets the notification status to the same value that was sent by the gateway.


### setAmount(amount)

Sets the transaction amount. Must be a non-negative value.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class) The amount to be debited or captured.

#### Return Value

Type: void

### `setGatewayAvsCode(gatewayAvsCode)`

Sets the AVS (address verification system) result code that the gateway returned. Maximum length of 64 characters.

#### Signature

`public void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Used to verify the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.

#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the date that the transaction occurred. Some gateways don’t send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) Date and time of the gateway communication.

#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the payment request. Maximum length of 255 characters.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Information on error messages sent from the gateway.

#### Return Value

Type: void

### setGatewayReferenceDetails(gatewayReferenceDetails)

Sets additional data that you can use for subsequent transactions. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

#### Signature

`global void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### setGatewayReferenceNumber(gatewayReferenceNumber)

Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

#### Signature

`global void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Unique transaction ID created by the payment gateway.

#### Return Value

Type: void

### setGatewayResultCode(gatewayResultCode)

Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

#### Signature

`global void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Gateway-specific result code. Map this value to a Salesforce-specific result code.

#### Return Value

Type: void

### setGatewayResultCodeDescription(gatewayResultCodeDescription)

Sets a description of the gateway-specific result code that a gateway returned. Maximum length of 1000 characters.

#### Signature

`global void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Description of the gateway’s result code. Use this field to learn more about why the gateway returned a certain result code.

#### Return Value

Type: void

### setId(id)

Sets the ID of a notification sent by the payment gateway.

#### Signature

`global void setId(String id)`



#### Parameters

-   **_id_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**: Type: [commercepayments.SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo) Description of the Salesforce result code value.

#### Return Value

Type: void

### setStatus(status)

Sets the notification status to the same value that was sent by the gateway.

#### Signature

`global void setStatus(commercepayments.NotificationStatus status)`



#### Parameters

-   **_status_**: Type: [NotificationStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationstatus/apex-enum-commercepayments-notificationstatus.md) Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Return Value

Type: void

