---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9936663df356c00b7792124b62dd77b28a955f815aa082bc616375e198b21512
title: AmountDetailsResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/amountdetailsresponse/apex-class-commercetax-amountdetailsresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-amountdetailsresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc4b010f1a2f66142bc103efb2425cdf72c402bf37e1fa827ea22fc5881d64b6
products:
  - Salesforce Platform
---

# AmountDetailsResponse Class

Sets tax amount fields based on a response from the external tax engine.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Example

In this example, an instance of `AmountDetailsResponse` class in a mock adapter calculates several tax amount fields. The `totalTax` and `totalAmount` parameters were defined in an instance of [`LineItemResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/lineitemresponse/apex-class-commercetax-lineitemresponse.md#lineitemresponse-class) class. The adapter then assigns the instance to `lineItemResponse`.


```apex
commercetax.AmountDetailsResponse amountResponse = new commercetax.AmountDetailsResponse();
amountResponse.setTotalAmountWithTax(totalTax+totalAmount);
amountResponse.setExemptAmount(0);
amountResponse.setTotalAmount(totalAmount);
amountResponse.setTaxAmount(totalTax);
lineItemResponse.setAmountDetails(amountResponse);
```

-   **[AmountDetailsResponse Methods](#amountdetailsresponse-methods)**  


    Learn more about the methods available from the `AmountDetailsResponse` class.


## AmountDetailsResponse Methods

Learn more about the methods available from the `AmountDetailsResponse` class.

The following are methods for `AmountDetailsResponse`.

-   **[setExemptAmount(exemptAmount)](#setexemptamountexemptamount)**  


    Sets the value of the ExemptAmount field.

-   **[setTaxAmount(taxAmount)](#settaxamounttaxamount)**  


    Sets the value of the TaxAmount field.

-   **[setTotalAmount(totalAmount)](#settotalamounttotalamount)**  


    Sets the value of the TotalAmount field.

-   **[setTotalAmountWithTax(totalAmtWithTax)](#settotalamountwithtaxtotalamtwithtax)**  


    Sets the value of the TotalAmountWithTax field.


### `setExemptAmount(exemptAmount)`

Sets the value of the ExemptAmount field.

#### Signature

`global void setExemptAmount(Double exemptAmount)`



#### Parameters

-   **_exemptAmount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount of a line item's total amount that's exempt from tax calculation.


#### Return Value

Type: void

### `setTaxAmount(taxAmount)`

Sets the value of the TaxAmount field.

#### Signature

`global void setTaxAmount(Double taxAmount)`



#### Parameters

-   **_taxAmount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The calculated amount of tax for a line item.


#### Return Value

Type: void

### `setTotalAmount(totalAmount)`

Sets the value of the TotalAmount field.

#### Signature

`global void setTotalAmount(Double totalAmount)`



#### Parameters

-   **_totalAmount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The total amount of a line item, excluding tax.


#### Return Value

Type: void

### `setTotalAmountWithTax(totalAmtWithTax)`

Sets the value of the TotalAmountWithTax field.

#### Signature

`global void setTotalAmountWithTax(Double totalAmtWithTax)`



#### Parameters

-   **_totalAmtWithTax_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The total amount of a line item combined with the calculated tax for that line item.


#### Return Value

Type: void

