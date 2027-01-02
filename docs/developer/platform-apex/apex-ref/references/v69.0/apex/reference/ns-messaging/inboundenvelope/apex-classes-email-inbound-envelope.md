---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66e49f0966e1af450d104821c2212089f293a71e8c8d266afa655dc2e826227d
title: InboundEnvelope Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/inboundenvelope/apex-classes-email-inbound-envelope.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-inbound-envelope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80c2d399644ae4e2c654e25d361476a0f32a0b2919c0d4876afc5a6a46111a85
products:
  - Salesforce Platform
---

# InboundEnvelope Class

The InboundEnvelope object stores the envelope information associated with the inbound email, and has the following fields.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## InboundEnvelope Properties

The following are properties for `InboundEnvelope`.

-   **[fromAddress](#fromaddress)**  


    The name that appears in the `From` field of the envelope, if any.

-   **[toAddress](#toaddress)**  


    The name that appears in the `To` field of the envelope, if any.


### fromAddress

The name that appears in the `From` field of the envelope, if any.

#### Signature

`public String fromAddress {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### toAddress

The name that appears in the `To` field of the envelope, if any.

#### Signature

`public String toAddress {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

