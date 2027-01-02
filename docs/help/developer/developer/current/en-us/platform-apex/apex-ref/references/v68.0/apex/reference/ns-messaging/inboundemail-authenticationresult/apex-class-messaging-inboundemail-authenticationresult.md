---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 270772d4ef765e7503f37ee7b8a0ddaed67a1d1a7746878b15ef933247ef2b9b
title: InboundEmail.AuthenticationResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/inboundemail-authenticationresult/apex-class-messaging-inboundemail-authenticationresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-inboundemail-authenticationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbc0ec43262c32095be85f067a6f32725524983a2c6ab518ac36cd99df5ae477
products:
  - Salesforce Platform
---

# InboundEmail.AuthenticationResult Class

Contains the authentication type and response for inbound emails.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

-   **[InboundEmail.AuthenticationResult Constructors](#inboundemailauthenticationresult-constructors)**  

-   **[InboundEmail.AuthenticationResult Properties](#inboundemailauthenticationresult-properties)**  


## InboundEmail.AuthenticationResult Constructors

The following are constructors for `InboundEmail.AuthenticationResult`.

-   **[InboundEmail.AuthenticationResult()](#inboundemailauthenticationresult)**  


    Creates a new instance of the `Messaging.InboundEmail.AuthenticationResult` class.


### InboundEmail.AuthenticationResult()

Creates a new instance of the `Messaging.InboundEmail.AuthenticationResult` class.

#### Signature

`public InboundEmail.AuthenticationResult()`



## InboundEmail.AuthenticationResult Properties

The following are properties for `InboundEmail.AuthenticationResult`.

-   **[authenticationResultFields](#authenticationresultfields)**  


    Additional information in authentication result headers. Examples include: `name: smtp.mailfrom` and `value: example.com`.

-   **[method](#method)**  


    The authentication method used for the security check. Possible values include `dkim`, `dmarc`, or `spf`.

-   **[result](#result)**  


    The result of the authentication check. When the email service is configured to verify the legitimacy of the sending server before processing a message, possible values include `pass` or `fail`. Otherwise, the value returned is `none`.


### `authenticationResultFields`

Additional information in authentication result headers. Examples include: `name: smtp.mailfrom` and `value: example.com`.

#### Signature

`public InboundEmail.AuthenticationResultField[] authenticationResultFields {get; set;}`



#### Property Value

Type: [InboundEmail.AuthenticationResultField](https://developer.salesforce.com/docs/platform/apex-ref/references/inboundemail-authenticationresultfield/apex-class-messaging-inboundemail-authenticationresultfield.md#inboundemailauthenticationresultfield-class)[]

### `method`

The authentication method used for the security check. Possible values include `dkim`, `dmarc`, or `spf`.

#### Signature

`public String method {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `result`

The result of the authentication check. When the email service is configured to verify the legitimacy of the sending server before processing a message, possible values include `pass` or `fail`. Otherwise, the value returned is `none`.

#### Signature

`public String result {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

