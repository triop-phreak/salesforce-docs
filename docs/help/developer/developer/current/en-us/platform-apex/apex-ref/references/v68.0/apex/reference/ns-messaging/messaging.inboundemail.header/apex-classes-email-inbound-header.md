---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46ac45782c49af10667e00be372f8b6f5cfb7f18bd7e7a707310674f074d6e4d
title: InboundEmail.Header Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/messaging.inboundemail.header/apex-classes-email-inbound-header.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-inbound-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1db452c011afceab7a6c6c45a06b896e130cdf54b3181a8d7dfd945c28c6e620
products:
  - Salesforce Platform
---

# InboundEmail.Header Class

An InboundEmail object stores RFC 2822 email header information in an InboundEmail.Header object with the following properties.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## InboundEmail.Header Properties

The following are properties for `InboundEmail.Header`.

-   **[name](#name)**  


    The name of the header parameter, such as `Date` or `Message-ID`.

-   **[value](#value)**  


    The value of the header.


### name

The name of the header parameter, such as `Date` or `Message-ID`.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### value

The value of the header.

#### Signature

`public String value {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

**See Also**  


-   [*Apex Developer Guide*: Apex Email Service](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-email-inbound-what-is.html)
-   [*Apex Developer Guide*: Using the InboundEmail Object](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-email-inbound-using.html)
-   [*Apex Developer Guide*: Inbound Email](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-email-inbound.html)
-   [*Internet Engineering Task Force (IETF) Data Tracker*: RFC 2822 Section 3.6](https://datatracker.ietf.org/doc/html/rfc2822#section-3.6)

