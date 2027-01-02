---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69fd043d14fd4c0a14849d35f5d091320440bcbed6fe12ddfb7b72b3c4f82a9f
title: CurrencyAmount Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/currencyamount/apex-class-richmessaging-currencyamount.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-currencyamount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c744c50f6658fc0da0e268e24d4768b0d0468b89027e8fe96f6f318913d15244
products:
  - Salesforce Platform
---

# CurrencyAmount Class

Represents a monetary amount in a specific currency.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[CurrencyAmount Properties](#currencyamount-properties)**  


## CurrencyAmount Properties

The following are properties for `CurrencyAmount`.

-   **[amount](#amount)**  


    The numeric amount value.

-   **[currency](#currency)**  


    The ISO currency code of the amount.


### `amount`

The numeric amount value.

#### Signature

`public Decimal amount {get; set;}`



#### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/decimal/apex-methods-system-decimal.md#decimal-class)

### `currency`

The ISO currency code of the amount.

#### Signature

`public String currency {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

