---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ced10b7cf33f284268b17627e75790f7aa69e00486d939ba4b149be8275d3bbe
title: TaxResults Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/taxresults/apex-class-blng-taxresults.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-taxresults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d958618f80bbbbbadfd258cca924eaa3ba2313b80ea32ff84c32a2faee95e156
products:
  - Salesforce Billing
---

# TaxResults Class

Contains a list of setter methods to populate the data returned from a tax callout. The data is passed back to Salesforce Billing from the tax connector.

## Namespace

blng

-   **[TaxResults Methods](#taxresults-methods)**  


## TaxResults Methods

The following are methods for `TaxResults`.

-   **[getId()](#getid)**  


    Returns the ID of the entity where tax was calculated.

-   **[getRate()](#getrate)**  


    Returns the tax rate.

-   **[getSummary()](#getsummary)**  


    Returns the summary that contains the error message.

-   **[getTax()](#gettax)**  


    Returns the tax amount.

-   **[isSuccess](#issuccess)**  


    Returns `true` if tax calculation was successful or `false` if tax calculation fails.

-   **[setRate(rate)](#setraterate)**  


    Sets the tax rate to the percentage specified by the parameter.

-   **[setTax(tax)](#settaxtax)**  


    Sets the tax amount.

-   **[setIsSuccess(isSuccess)](#setissuccessissuccess)**  


    Sets `isSuccess` to true if tax calculation was successful, otherwise sets isSuccess to false.

-   **[setId(id)](#setidid)**  


    Sets the ID of the entity where tax was calculated.

-   **[setSummary(summary)](#setsummarysummary)**  


    If tax isn't calculated successfully, assign error message to the summary.


### getId()

Returns the ID of the entity where tax was calculated.

#### Signature

`global static void getId()`

#### Parameters

**_id_:** Type: String

#### Return Value

Type: void

### getRate()

Returns the tax rate.

#### Signature

`global static void getRate()`

#### Parameters

**_rate_:** Type: Decimal

#### Return Value

Type: void

### getSummary()

Returns the summary that contains the error message.

#### Signature

`global static void getSummary()`

#### Parameters

**_summary_:** Type: String

#### Return Value

Type: void

### getTax()

Returns the tax amount.

#### Signature

`global static void getTax()`

#### Parameters

**_tax_:** Type: Decimal

#### Return Value

Type: void

### isSuccess

Returns `true` if tax calculation was successful or `false` if tax calculation fails.

#### Signature

`global static void isSuccess()`

#### Parameters

**_isSuccess_:** Type: Boolean

#### Return Value

Type: void

### setRate(rate)

Sets the tax rate to the percentage specified by the parameter.

#### Signature

`global static void setRate(Decimal rate)`



#### Parameters

**_rate_:** Type: Decimal

#### Return Value

Type: void

### setTax(tax)

Sets the tax amount.

#### Signature

`global static void setTax(Decimal tax)`



#### Parameters

**_tax_:** Type: Decimal Assigns tax.

#### Return Value

Type: void

### setIsSuccess(isSuccess)

Sets `isSuccess` to true if tax calculation was successful, otherwise sets isSuccess to false.

#### Signature

`global static void setIsSuccess(Boolean isSuccess)`



#### Parameters

**_isSuccess_:** Type: Boolean

#### Return Value

Type: void

### setId(id)

Sets the ID of the entity where tax was calculated.

#### Signature

`global static void setId(String id)`



#### Parameters

**_id_:** Type: String


```nolang
In case of GET Tax Call: Assign Invoiceline/Orderproduct Id
In case of Post/Cancel Tax Call: Assign Invoice Id
```

#### Return Value

Type: void

### setSummary(summary)

If tax isn't calculated successfully, assign error message to the summary.

#### Signature

`global static void setSummary(String summary)`



#### Parameters

**_summary_:** Type: String

#### Return Value

Type: void

