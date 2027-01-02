---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4063d1f2ebfb6f88ab8f4afdfdb88f99f2436b36bd80a93e18f26b055b5651c
title: RuleDetailsResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/ruledetailsresponse/apex-class-commercetax-ruledetailsresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-ruledetailsresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63a917125c797e116ffe8718ce281ce8d599f10d8afc240ebe90abf1f1605161
products:
  - Salesforce Platform
---

# RuleDetailsResponse Class

Contains details about the tax rules used for tax calculation.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[RuleDetailsResponse Methods](#ruledetailsresponse-methods)**  


    Learn more about the available methods with the `RuleDetailsResponse` class.


## RuleDetailsResponse Methods

Learn more about the available methods with the `RuleDetailsResponse` class.

The `RuleDetailsResponse` includes these methods.

-   **[RuleDetailsResponse()](#ruledetailsresponse)**  


    Contains information about the tax rules used when calculating tax for line items.

-   **[setNonTaxableRuleId(nonTaxableRuleId)](#setnontaxableruleidnontaxableruleid)**  


    Sets the NonTaxableRuleId field of the `RuleDetailsResponse`.

-   **[setNonTaxableType(nonTaxableType)](#setnontaxabletypenontaxabletype)**  


    Sets the NonTaxableType field of the `RuleDetailsResponse`.

-   **[setRateRuleId(rateRuleId)](#setrateruleidrateruleid)**  


    Sets the RateRuleId field of the `RuleDetailsResponse`.

-   **[setRateSourceId(rateSourceId)](#setratesourceidratesourceid)**  


    Sets the RateSourceId field on the `RuleDetailsResponse`.


### `RuleDetailsResponse()`

Contains information about the tax rules used when calculating tax for line items.

#### Signature

`global void RuleDetailsResponse()`



#### Return Value

Type: void

### `setNonTaxableRuleId(nonTaxableRuleId)`

Sets the NonTaxableRuleId field of the `RuleDetailsResponse`.

#### Signature

`global void setNonTaxableRuleId(String nonTaxableRuleId)`



#### Parameters

-   **_nonTaxableRuleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the tax rule applied to non-taxable line items.


#### Return Value

Type: void

### `setNonTaxableType(nonTaxableType)`

Sets the NonTaxableType field of the `RuleDetailsResponse`.

#### Signature

`global void setNonTaxableType(String nonTaxableType)`



#### Parameters

-   **_nonTaxableType_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Reason (from several possible types) that a line item is non-taxable.


#### Return Value

Type: void

### `setRateRuleId(rateRuleId)`

Sets the RateRuleId field of the `RuleDetailsResponse`.

#### Signature

`global void setRateRuleId(String rateRuleId)`



#### Parameters

-   **_rateRuleId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the tax rule used to determine a tax rate.


#### Return Value

Type: void

### `setRateSourceId(rateSourceId)`

Sets the RateSourceId field on the `RuleDetailsResponse`.

#### Signature

`global void setRateSourceId(String rateSourceId)`



#### Parameters

-   **_rateSourceId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the source object used for calculating tax rate.


#### Return Value

Type: void

