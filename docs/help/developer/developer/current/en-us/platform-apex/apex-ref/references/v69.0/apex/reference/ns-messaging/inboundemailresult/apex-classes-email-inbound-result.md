---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ee59b55c27f5ba049c0cc444a1ff05eafa2721870aaacff8e6070f3a2a8f02c
title: InboundEmailResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/inboundemailresult/apex-classes-email-inbound-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-inbound-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69ec77fce42076a91acdfe5290e0a8ed9277df35733c0008d184fe5bd459e329
products:
  - Salesforce Platform
---

# InboundEmailResult Class

The InboundEmailResult object is used to return the result of the email service. If this object is null, the result is assumed to be successful.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## InboundEmailResult Properties

The following are properties for `InboundEmailResult`.

-   **[message](#message)**  


    A message that Salesforce returns in the body of a reply email. This field can be populated with text irrespective of the value returned by the `Success` field.

-   **[success](#success)**  


    A value that indicates whether the email was successfully processed.


### message

A message that Salesforce returns in the body of a reply email. This field can be populated with text irrespective of the value returned by the `Success` field.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### success

A value that indicates whether the email was successfully processed.

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If `false`, Salesforce rejects the inbound email and sends a reply email to the original sender containing the message specified in the `Message` field.

