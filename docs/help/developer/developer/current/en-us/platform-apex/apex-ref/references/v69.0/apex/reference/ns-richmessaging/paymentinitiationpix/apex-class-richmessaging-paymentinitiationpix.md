---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92c1950bb7ce03c0f4521fd447be21a7bb8022b9c92d54347cbe42fc89e9c6b7
title: PaymentInitiationPix Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/paymentinitiationpix/apex-class-richmessaging-paymentinitiationpix.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymentinitiationpix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f31bdfbcfd359dab1d6d8002402489b5631717b514eef5001808767de358bad
products:
  - Salesforce Platform
---

# PaymentInitiationPix Class

Represents PIX-specific payment initiation details.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentInitiationPix Properties](#paymentinitiationpix-properties)**  


## PaymentInitiationPix Properties

The following are properties for `PaymentInitiationPix`.

-   **[keyType](#keytype)**  


    The PIX key type.

-   **[keyTypeValue](#keytypevalue)**  


    The PIX key type variable.

-   **[key](#key)**  


    The PIX key value.

-   **[keyValue](#keyvalue)**  


    The PIX key variable.

-   **[endToEndId](#endtoendid)**  


    The end-to-end identifier of the PIX transaction.

-   **[endToEndIdValue](#endtoendidvalue)**  


    The end-to-end ID variable of the PIX transaction.


### `keyType`

The PIX key type.

#### Signature

`public String keyType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `keyTypeValue`

The PIX key type variable.

#### Signature

`public RichMessaging.PaymentInitiationPixKeyType keyTypeValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationPixKeyType](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationpixkeytype/apex-enum-richmessaging-paymentinitiationpixkeytype.md)

### `key`

The PIX key value.

#### Signature

`public String key {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `keyValue`

The PIX key variable.

#### Signature

`public String keyValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `endToEndId`

The end-to-end identifier of the PIX transaction.

#### Signature

`public String endToEndId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `endToEndIdValue`

The end-to-end ID variable of the PIX transaction.

#### Signature

`public String endToEndIdValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

