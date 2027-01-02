---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74498b6b77bf4644f771436ce2f714888c536f72937a9957c234b5280d6ab475
title: OrderExpiration Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/orderexpiration/apex-class-richmessaging-orderexpiration.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-orderexpiration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3272904b656fcb915d53b5151781e76d397c3ab0e884ab786c96beb50a12d59c
products:
  - Salesforce Platform
---

# OrderExpiration Class

Represents the expiration information of an order.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[OrderExpiration Properties](#orderexpiration-properties)**  


## OrderExpiration Properties

The following are properties for `OrderExpiration`.

-   **[expirationDateTime](#expirationdatetime)**  


    The expiration date and time of the order.

-   **[expirationDateTimeValue](#expirationdatetimevalue)**  


    The expiration date and time variable of the order.

-   **[durationFromCreation](#durationfromcreation)**  


    The duration after creation when the order expires (in seconds).

-   **[durationFromCreationValue](#durationfromcreationvalue)**  


    The duration from creation variable of the order expiration.


### `expirationDateTime`

The expiration date and time of the order.

#### Signature

`public Datetime expirationDateTime {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `expirationDateTimeValue`

The expiration date and time variable of the order.

#### Signature

`public Datetime expirationDateTimeValue {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `durationFromCreation`

The duration after creation when the order expires (in seconds).

#### Signature

`public Long durationFromCreation {get; set;}`



#### Property Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

### `durationFromCreationValue`

The duration from creation variable of the order expiration.

#### Signature

`public Long durationFromCreationValue {get; set;}`



#### Property Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

