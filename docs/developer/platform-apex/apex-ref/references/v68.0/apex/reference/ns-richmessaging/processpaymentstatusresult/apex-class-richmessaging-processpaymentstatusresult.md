---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f05f0e77b9b138116321b3018c15ff8981164226e644adc72d2b491b02a306d
title: ProcessPaymentStatusResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/processpaymentstatusresult/apex-class-richmessaging-processpaymentstatusresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-processpaymentstatusresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5d0c52b2c3c8f9e748d71f950370533de6771880d929047e93b446cf0a73586
products:
  - Salesforce Platform
---

# ProcessPaymentStatusResult Class

Represents the result of processing a payment status update.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessPaymentStatusResult Properties](#processpaymentstatusresult-properties)**  


## ProcessPaymentStatusResult Properties

The following are properties for `ProcessPaymentStatusResult`.

-   **[status](#status)**  


    The processing status of the payment status update.

-   **[message](#message)**  


    An optional message describing the result.


### `status`

The processing status of the payment status update.

#### Signature

`public RichMessaging.ProcessPaymentResultStatus status {get; set;}`



#### Property Value

Type: [RichMessaging.ProcessPaymentResultStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/processpaymentresultstatus/apex-enum-richmessaging-processpaymentresultstatus.md)

### `message`

An optional message describing the result.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

