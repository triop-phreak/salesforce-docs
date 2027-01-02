---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b6eb3d010f07595279d4146c3dbd9f805322b8752e1cf2064335a2bf802b04b
title: OutputResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/outputresult/apex-class-blng-outputresult.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-outputresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b7f9fdb587391fabd9f06b959161debe324027b35d5bfcdbdf8b7055ec5957d
products:
  - Salesforce Billing
---

# OutputResult Class

Stores and shows the results of the capture payment request made to the payment gateway.

## Namespace

blng

-   **[OutputResult Methods](#outputresult-methods)**  


## OutputResult Methods

The following are methods for `OutputResult`.

-   **[setIsSuccess(isSuccess)](#setissuccessissuccess)**  


    Sets the results of the capture request gateway communication as either `true` (successful) or `false` (failed).

-   **[isSuccess(isSuccess)](#issuccessissuccess)**  


    Shows whether the capture payment request was successful in the payment gateway.

-   **[setErrorMessage(errorMessage)](#seterrormessageerrormessage)**  


    Sets the error message following a failed payment capture request made to the payment gateway.

-   **[getErrorMessage()](#geterrormessage)**  


    Returns the error message that the payment gateway sent following a failed capture payment request.


### setIsSuccess(isSuccess)

Sets the results of the capture request gateway communication as either `true` (successful) or `false` (failed).

#### Signature

`global static void setIsSuccess(boolean isSuccess)`



#### Parameters

**_isSuccess_:** Type: boolean

#### Return Value

Type: Void

### isSuccess(isSuccess)

Shows whether the capture payment request was successful in the payment gateway.

#### Signature

`global static Boolean isSuccess`



#### Return Value

Type: Boolean

### setErrorMessage(errorMessage)

Sets the error message following a failed payment capture request made to the payment gateway.

#### Signature

`global static void setErrorMessage(String errorMessage)`



#### Parameters

**_errorMessage_:** Type: String Error message containing information about the failed gateway communication. For information about the error message, see the documentation for your gateway.

#### Return Value

Type: void

### getErrorMessage()

Returns the error message that the payment gateway sent following a failed capture payment request.

#### Signature

`global static String getErrorMessage()`



#### Return Value

Type: String

