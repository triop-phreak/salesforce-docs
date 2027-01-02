---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb78503b6ce04372ddb579c219dec96d543cebe704fc48c1b8ecf9ab21850b84
title: TransactionResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/transactionresult/apex-class-blng-transactionresult.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-transactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d2988401ac53990be3445623b53a8c4acfe5ff6c9e1f9588fda8185de818efb
products:
  - Salesforce Billing
---

# TransactionResult Class

Holds the result of the transaction.

## Namespace

blng

-   **[TransactionResult Methods](#transactionresult-methods)**  


## TransactionResult Methods

The following are methods for `TransactionResult`.

-   **[setResponseCodeMessage(responseCodeMessage)](#setresponsecodemessageresponsecodemessage)**  


    Sets ResponseCodeMessage.

-   **[getResponseCodeMessage()](#getresponsecodemessage)**  


    Gets ResponseCodeMessage.

-   **[setCardCodeResponse(cardCodeResponse)](#setcardcoderesponsecardcoderesponse)**  


    Sets CardCodeResponse.

-   **[getCardCodeResponse()](#getcardcoderesponse)**  


    Gets CardCodeResponse.

-   **[setCustomerProfileToken(customerProfileToken)](#setcustomerprofiletokencustomerprofiletoken)**  


    Sets customerProfileToken.

-   **[getCustomerProfileToken()](#getcustomerprofiletoken)**  


    Gets CustomerProfileToken.

-   **[setPaymentToken(paymentToken)](#setpaymenttokenpaymenttoken)**  


    Sets PaymentToken.

-   **[getPaymentToken()](#getpaymenttoken)**  


    Gets PaymentToken.

-   **[setResponseStatus(responseStatus)](#setresponsestatusresponsestatus)**  


    Sets ResponseStatus.

-   **[getResponseStatus()](#getresponsestatus)**  


    Gets ResponseStatus.

-   **[setGatewayRequest(gatewayRequest)](#setgatewayrequestgatewayrequest)**  


    Sets the capture payment request sent to the payment gateway.

-   **[getGatewayRequest(gatewayRequest)](#getgatewayrequestgatewayrequest)**  


    Returns the string containing the payment capture request sent to the gateway.

-   **[setGatewayResponse(gatewayResponse)](#setgatewayresponsegatewayresponse)**  


    Returns the gateway's response following a capture payment transaction.

-   **[getGatewayResponse(gatewayResponse)](#getgatewayresponsegatewayresponse)**  


    Returns the string containing the gateway's response from a capture payment transaction.

-   **[setResponseMessage(responseMessage)](#setresponsemessageresponsemessage)**  


    Sets ResponseMessage.

-   **[getResponseMessage()](#getresponsemessage)**  


    Gets ResponseMessage.

-   **[setResponseCode(responseCode)](#setresponsecoderesponsecode)**  


    Sets ResponseCode.

-   **[getResponseCode()](#getresponsecode)**  


    Gets ResponseCodeMessage.

-   **[setResponseToValidate(responseToValidate)](#setresponsetovalidateresponsetovalidate)**  


    Sets ResponseToValidate.

-   **[getResponseToValidate()](#getresponsetovalidate)**  


    Gets Response To Validate.

-   **[setGatewayId(gatewayId)](#setgatewayidgatewayid)**  


    Sets Gateway ID.

-   **[getGatewayId()](#getgatewayid)**  


    Gets Gateway ID.

-   **[setType(type)](#settypetype)**  


    Sets Type.

-   **[getType()](#gettype)**  


    Gets Type.

-   **[setRequestTypeOfPayment(requestTypeOfPayment)](#setrequesttypeofpaymentrequesttypeofpayment)**  


    Sets RequestTypeOfPayment.

-   **[getRequestTypeofPayment()](#getrequesttypeofpayment)**  


    Gets RequestTypeOfPayment.

-   **[setRequestTransactionType(requestTransactionType)](#setrequesttransactiontyperequesttransactiontype)**  


    Sets RequestTransactionType.

-   **[getRequestTransactionType()](#getrequesttransactiontype)**  


    Gets RequestTransactionType.

-   **[setIsSuccess(isSuccess)](#setissuccessissuccess)**  


    Sets IsSuccess

-   **[getIsSuccess()](#getissuccess)**  


    Gets IsSuccess.

-   **[setError(error)](#seterrorerror)**  


    Sets Error.

-   **[getErrors()](#geterrors)**  


    Gets Errors.

-   **[setResponseValueByKey(getResponseValueByKey)](#setresponsevaluebykeygetresponsevaluebykey)**  


    Sets ResponseValueByKey

-   **[getResponseValueByKey()](#getresponsevaluebykey)**  


    Gets ResponseValueByKey.

-   **[setId(Id)](#setidid)**  


    Sets ID.

-   **[getId()](#getid)**  


    Gets ID.

-   **[setMessage(message)](#setmessagemessage)**  


    Sets Message.

-   **[getMessage()](#getmessage)**  


    Gets Message.

-   **[setEntity(entity)](#setentityentity)**  


    Sets Message.

-   **[getEntity()](#getentity)**  


    Gets Message.

-   **[setGatewayStatus(gatewayStatus)](#setgatewaystatusgatewaystatus)**  


    Sets gatewayStatus.

-   **[getGatewayStatus()](#getgatewaystatus)**  


    Gets GatewayStatus.


### setResponseCodeMessage(responseCodeMessage)

Sets ResponseCodeMessage.

#### Signature

`global void setResponseCodeMessage(String responseCodeMessage)`



#### Parameters

**_responseCodeMessage_:** Type: String

#### Return Value

Type: void

### getResponseCodeMessage()

Gets ResponseCodeMessage.

#### Signature

`global String getResponseCodeMessage()`



#### Return Value

Type: String

### setCardCodeResponse(cardCodeResponse)

Sets CardCodeResponse.

#### Signature

`global void setCardCodeResponse(String cardCodeResponse)`



#### Parameters

**_cardCodeResponse_:** Type: String

#### Return Value

Type: void

### getCardCodeResponse()

Gets CardCodeResponse.

#### Signature

`global String getCardCodeResponse()`



#### Return Value

Type: String

### setCustomerProfileToken(customerProfileToken)

Sets customerProfileToken.

#### Signature

`global void setCustomerProfileToken(String customerProfileToken)`



#### Parameters

**_customerProfileToken_:** Type: String

#### Return Value

Type: void

### getCustomerProfileToken()

Gets CustomerProfileToken.

#### Signature

`global String getCustomerProfileToken()`



#### Return Value

Type: String

### setPaymentToken(paymentToken)

Sets PaymentToken.

#### Signature

`public void setPaymentToken(String paymentToken)`



#### Parameters

**_paymentToken_:** Type: String

#### Return Value

Type: void

### getPaymentToken()

Gets PaymentToken.

#### Signature

`global String getPaymentToken()`



#### Return Value

Type: String

### setResponseStatus(responseStatus)

Sets ResponseStatus.

#### Signature

`global void setResponseStatus(String responseStatus)`



#### Parameters

**_responseStatus_:** Type: String

#### Return Value

Type: void

### getResponseStatus()

Gets ResponseStatus.

#### Signature

`global String getResponseStatus()`



#### Return Value

Type: String

### setGatewayRequest(gatewayRequest)

Sets the capture payment request sent to the payment gateway.

#### Signature

`global void setGatewayRequest(String gatewayRequest)`



#### Parameters

**_gatewayRequest_:** Type: String

#### Return Value

Type: Void

### getGatewayRequest(gatewayRequest)

Returns the string containing the payment capture request sent to the gateway.

#### Signature

`global String GatewayRequest()`



#### Return Value

Type: String

### setGatewayResponse(gatewayResponse)

Returns the gateway's response following a capture payment transaction.

#### Signature

`global void setGatewayResponse(String gatewayResponse)`



#### Parameters

**_gatewayResponse_:** Type: String

#### Return Value

Type: void

### getGatewayResponse(gatewayResponse)

Returns the string containing the gateway's response from a capture payment transaction.

#### Signature

`global void getGatewayResponse()`



#### Return Value

Type: Void

### setResponseMessage(responseMessage)

Sets ResponseMessage.

#### Signature

`global void setResponseMessage(String responseMessage)`



#### Parameters

**_responseMessage_:** Type: String

#### Return Value

Type: void

### getResponseMessage()

Gets ResponseMessage.

#### Signature

`global String getResponseMessage()`



#### Return Value

Type: String

### setResponseCode(responseCode)

Sets ResponseCode.

#### Signature

`global void setResponseCode(String responseCode)`



#### Parameters

**_responseCode_:** Type: String

#### Return Value

Type: void

### getResponseCode()

Gets ResponseCodeMessage.

#### Signature

`global String getResponseCode()`



#### Return Value

Type: String

### setResponseToValidate(responseToValidate)

Sets ResponseToValidate.

#### Signature

`global void setResponseToValidate(String responseToValidate)`



#### Parameters

**_responseToValidate_:** Type: String

#### Return Value

Type: void

### getResponseToValidate()

Gets Response To Validate.

#### Signature

`public String getResponseToValidate()`



#### Return Value

Type: String

### setGatewayId(gatewayId)

Sets Gateway ID.

#### Signature

`global void setGatewayId(String gatewayId)`



#### Parameters

**_gatewayId_:** Type: String

#### Return Value

Type: void

### getGatewayId()

Gets Gateway ID.

#### Signature

`global String getGatewayId()`



#### Return Value

Type: String

### setType(type)

Sets Type.

#### Signature

`global void setType(String type)`



#### Parameters

**_type_:** Type: String

#### Return Value

Type: void

### getType()

Gets Type.

#### Signature

`global String getType()`



#### Return Value

Type: String

### setRequestTypeOfPayment(requestTypeOfPayment)

Sets RequestTypeOfPayment.

#### Signature

`global void setRequestTypeOfPayment(String requestTypeOfPayment)`



#### Parameters

**_requestTypeOfPayment_:** Type: String

#### Return Value

Type: void

### getRequestTypeofPayment()

Gets RequestTypeOfPayment.

#### Signature

`global String getRequestTypeofPayment()`



#### Return Value

Type: String

### setRequestTransactionType(requestTransactionType)

Sets RequestTransactionType.

#### Signature

`global void setRequestTransactionType(String requestTransactionType)`



#### Parameters

**_requestTransactionType_:** Type: String

#### Return Value

Type: void

### getRequestTransactionType()

Gets RequestTransactionType.

#### Signature

`global String getRequestTransactionType()`



#### Return Value

Type: String

### setIsSuccess(isSuccess)

Sets IsSuccess

#### Signature

`global void setIsSuccess(Boolean isSuccess)`



#### Parameters

**_isSuccess_:** Type: Boolean

#### Return Value

Type: void

### getIsSuccess()

Gets IsSuccess.

#### Signature

`global Boolean getIsSuccess()`



#### Return Value

Type: Boolean

### setError(error)

Sets Error.

#### Signature

`global void setError(String error)`



#### Parameters

**_error_:** Type: String

#### Return Value

Type: void

### getErrors()

Gets Errors.

#### Signature

`public List<String> getErrors()`



#### Return Value

Type: List\<String>

### setResponseValueByKey(getResponseValueByKey)

Sets ResponseValueByKey

#### Signature

`public void setResponseValueByKey(Map<String,String> getResponseValueByKey)`



#### Parameters

**_getResponseValueByKey_:** Type: Map\<String,String>

#### Return Value

Type: void

### getResponseValueByKey()

Gets ResponseValueByKey.

#### Signature

`global Map<string, string> getResponseValueByKey()`



#### Return Value

Type: Map\<string, string>

### setId(Id)

Sets ID.

#### Signature

`global void setId(String Id)`



#### Parameters

**_Id_:** Type: String

#### Return Value

Type: void

### getId()

Gets ID.

#### Signature

`global String getId()`



#### Return Value

Type: String

### setMessage(message)

Sets Message.

#### Signature

`global void setMessage(String message)`



#### Parameters

**_message_:** Type: String

#### Return Value

Type: void

### getMessage()

Gets Message.

#### Signature

`global String getMessage()`



#### Return Value

Type: String

### setEntity(entity)

Sets Message.

#### Signature

`global void setEntity(String entity)`



#### Parameters

**_entity_:** Type: String

#### Return Value

Type: void

### getEntity()

Gets Message.

#### Signature

`global String getEntity()`



#### Return Value

Type: String

### setGatewayStatus(gatewayStatus)

Sets gatewayStatus.

#### Signature

`global void setGatewayStatus(GatewayStatusType gatewayStatus)`



#### Parameters

**_gatewayStatus_:** Type: GatewayStatusType

#### Return Value

Type: void

### getGatewayStatus()

Gets GatewayStatus.

#### Signature

`global GatewayStatusType getGatewayStatus()`



#### Return Value

Type: GatewayStatusType

