---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fbf6bf4f241db6ec19be98343a5bb3e09d1394b34915bc381841125a898331c
title: InboundEmail.AuthenticationResultField Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/inboundemail-authenticationresultfield/apex-class-messaging-inboundemail-authenticationresultfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-inboundemail-authenticationresultfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eba9e049a2fc698b3928e274aa7e62d53a084f5d4362556bb76606ba76fec197
products:
  - Salesforce Platform
---

# InboundEmail.AuthenticationResultField Class

Contains field data from the authentication result response for inbound emails.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

-   **[InboundEmail.AuthenticationResultField Constructors](#inboundemailauthenticationresultfield-constructors)**  

-   **[InboundEmail.AuthenticationResultField Properties](#inboundemailauthenticationresultfield-properties)**  


## InboundEmail.AuthenticationResultField Constructors

The following are constructors for `InboundEmail.AuthenticationResultField`.

-   **[InboundEmail.AuthenticationResultField()](#inboundemailauthenticationresultfield)**  


    Creates a new instance of the `Messaging.InboundEmail.AuthenticationResultField` class.


### InboundEmail.AuthenticationResultField()

Creates a new instance of the `Messaging.InboundEmail.AuthenticationResultField` class.

#### Signature

`public InboundEmail.AuthenticationResultField()`



## InboundEmail.AuthenticationResultField Properties

The following are properties for `InboundEmail.AuthenticationResultField`.

-   **[name](#name)**  


    The authentication result field name. For example: `smtp.mailfrom`.

-   **[value](#value)**  


    The authentication result field value. For example: `example.com`.


### `name`

The authentication result field name. For example: `smtp.mailfrom`.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `value`

The authentication result field value. For example: `example.com`.

#### Signature

`public String value {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

