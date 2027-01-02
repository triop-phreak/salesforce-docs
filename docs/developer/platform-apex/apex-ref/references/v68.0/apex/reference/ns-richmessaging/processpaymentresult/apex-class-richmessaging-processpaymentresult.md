---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3812762e22198ad3804f2b0ae6a9db5c61da41bad95114ac0627a588ae7210a1
title: ProcessPaymentResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/processpaymentresult/apex-class-richmessaging-processpaymentresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-processpaymentresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3642ba75c8b9ab88d674b3b5cd8918db4452a7eaec8819aa69a48373c9c07ea1
products:
  - Salesforce Platform
---

# ProcessPaymentResult Class

Represents the result of a payment processing operation.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessPaymentResult Constructors](#processpaymentresult-constructors)**  

-   **[ProcessPaymentResult Properties](#processpaymentresult-properties)**  


## ProcessPaymentResult Constructors

The following are constructors for `ProcessPaymentResult`.

-   **[ProcessPaymentResult(resultStatus, errorMessage)](#processpaymentresultresultstatus-errormessage)**  


    Creates a new instance of the `RichMessaging.ProcessPaymentResult` class.

-   **[ProcessPaymentResult(resultStatus)](#processpaymentresultresultstatus)**  


    Creates a new instance of the `RichMessaging.ProcessPaymentResult` class.


### `ProcessPaymentResult(resultStatus, errorMessage)`

Creates a new instance of the `RichMessaging.ProcessPaymentResult` class.

#### Signature

`public ProcessPaymentResult(RichMessaging.ProcessPaymentResultStatus resultStatus, String errorMessage)`



#### Parameters

-   **_resultStatus_**: Type: [RichMessaging.ProcessPaymentResultStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentresultstatus/apex-enum-richmessaging-processpaymentresultstatus.md) The status of the payment processing result.
-   **_errorMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The error message associated with the payment processing result, if any.

### `ProcessPaymentResult(resultStatus)`

Creates a new instance of the `RichMessaging.ProcessPaymentResult` class.

#### Signature

`public ProcessPaymentResult(RichMessaging.ProcessPaymentResultStatus resultStatus)`



#### Parameters

-   **_resultStatus_**: Type: [RichMessaging.ProcessPaymentResultStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentresultstatus/apex-enum-richmessaging-processpaymentresultstatus.md) The status of the payment processing result.

## ProcessPaymentResult Properties

The following are properties for `ProcessPaymentResult`.

-   **[errorMessage](#errormessage)**  


    The error message associated with the payment processing result, if any.

-   **[resultStatus](#resultstatus)**  


    The status of the payment processing result.


### `errorMessage`

The error message associated with the payment processing result, if any.

#### Signature

`public String errorMessage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `resultStatus`

The status of the payment processing result.

#### Signature

`public RichMessaging.ProcessPaymentResultStatus resultStatus {get; set;}`



#### Property Value

Type: [RichMessaging.ProcessPaymentResultStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentresultstatus/apex-enum-richmessaging-processpaymentresultstatus.md)

