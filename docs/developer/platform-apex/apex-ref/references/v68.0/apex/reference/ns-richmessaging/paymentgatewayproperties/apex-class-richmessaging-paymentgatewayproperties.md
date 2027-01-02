---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5049a8160519091f6efabb8fc1785d830bf7e73c7ff1a154e80f5688ae9d3062
title: PaymentGatewayProperties Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/paymentgatewayproperties/apex-class-richmessaging-paymentgatewayproperties.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymentgatewayproperties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72fce629504834edeaae50b62935cacd214d19f960eef8fa84b68acd534aaf3c
products:
  - Salesforce Platform
---

# PaymentGatewayProperties Class

Represents gateway-specific properties for a payment.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentGatewayProperties Properties](#paymentgatewayproperties-properties)**  


## PaymentGatewayProperties Properties

The following are properties for `PaymentGatewayProperties`.

-   **[returnUrl](#returnurl)**  


    The return URL for the gateway payment.

-   **[returnUrlValue](#returnurlvalue)**  


    The return URL variable for the gateway payment.

-   **[callbackUrl](#callbackurl)**  


    The callback URL for the gateway payment notifications.

-   **[callbackUrlValue](#callbackurlvalue)**  


    The callback URL variable for the gateway payment.


### `returnUrl`

The return URL for the gateway payment.

#### Signature

`public String returnUrl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `returnUrlValue`

The return URL variable for the gateway payment.

#### Signature

`public String returnUrlValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `callbackUrl`

The callback URL for the gateway payment notifications.

#### Signature

`public String callbackUrl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `callbackUrlValue`

The callback URL variable for the gateway payment.

#### Signature

`public String callbackUrlValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

