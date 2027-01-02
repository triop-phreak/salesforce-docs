---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2613e13310631c4267f79f6b52cb6be6f244efa5ad5504a1e97cb3b1f5da3ee
title: AuthRequestResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/authrequestresult/apex-class-richmessaging-authrequestresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-authrequestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 867907865c17f5ca19d40fd7a8e3affef391630d7d827f314dcc16268f0127ec
products:
  - Salesforce Platform
---

# AuthRequestResult Class

This class contains the result from handling the authorization request response.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[AuthRequestResult Constructors](#authrequestresult-constructors)**  

-   **[AuthRequestResult Properties](#authrequestresult-properties)**  


## AuthRequestResult Constructors

The following are constructors for `AuthRequestResult`.

-   **[AuthRequestResult(redirectPageReference, resultStatus, expirationDateTime)](#authrequestresultredirectpagereference-resultstatus-expirationdatetime)**  


    Creates a new instance of the `RichMessaging.AuthRequestResult` class.


### `AuthRequestResult(redirectPageReference, resultStatus, expirationDateTime)`

Creates a new instance of the `RichMessaging.AuthRequestResult` class.

#### Signature

`public AuthRequestResult(System.PageReference redirectPageReference, RichMessaging.AuthRequestResultStatus resultStatus, Datetime expirationDateTime)`



#### Parameters

-   **_redirectPageReference_**: Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md) The reference to the redirect page.
-   **_resultStatus_**: Type: [RichMessaging.AuthRequestResultStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/authrequestresultstatus/apex-enum-richmessaging-authrequestresultstatus.md) The result status value.
-   **_expirationDateTime_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) The expiration time.

## AuthRequestResult Properties

The following are properties for `AuthRequestResult`.

-   **[expirationDateTime](#expirationdatetime)**  


    The expiration date and time.

-   **[redirectPageReference](#redirectpagereference)**  


    The reference to the redirect page.

-   **[resultStatus](#resultstatus)**  


    The result status value.


### `expirationDateTime`

The expiration date and time.

#### Signature

`public Datetime expirationDateTime {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `redirectPageReference`

The reference to the redirect page.

#### Signature

`public System.PageReference redirectPageReference {get; set;}`



#### Property Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)

### `resultStatus`

The result status value.

#### Signature

`public RichMessaging.AuthRequestResultStatus resultStatus {get; set;}`



#### Property Value

Type: [RichMessaging.AuthRequestResultStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/authrequestresultstatus/apex-enum-richmessaging-authrequestresultstatus.md)

