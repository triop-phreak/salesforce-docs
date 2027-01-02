---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86ed452b349c8bc9fa1b403b291609a708bcef813effcd44f094b69b43b120ff
title: PaymentError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/paymenterror/apex-class-richmessaging-paymenterror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymenterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 174246fa461e53c611fa546ba59d9c2576777c6107a15dca367ce532c0fefafa
products:
  - Salesforce Platform
---

# PaymentError Class

Represents an error that occurred during a payment transaction.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentError Properties](#paymenterror-properties)**  


## PaymentError Properties

The following are properties for `PaymentError`.

-   **[code](#code)**  


    The error code returned by the payment gateway.

-   **[message](#message)**  


    The error message describing the payment failure.


### `code`

The error code returned by the payment gateway.

#### Signature

`public String code {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `message`

The error message describing the payment failure.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

