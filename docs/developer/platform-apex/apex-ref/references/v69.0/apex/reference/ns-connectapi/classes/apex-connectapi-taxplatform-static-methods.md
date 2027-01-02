---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8308dbb49545bf98e2feeea8dd08ced58647134fd7d82f216f5ec5f757eb90b3
title: TaxPlatform Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-taxplatform-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-taxplatform-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ec3a5637ce23b9e19f4aa0675794d204b42c7ea4266c7747c91b76073e5bb1e
products:
  - Salesforce Platform
---

# TaxPlatform Class

Apply or cancel tax.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## TaxPlatform Methods

These methods are for `TaxPlatform`. All methods are static.

-   **[calculateTax(calculateTax)](#calculatetaxcalculatetax)**  


    Apply tax or cancel tax.


### `calculateTax(calculateTax)`

Apply tax or cancel tax.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.CalculateTaxResponse calculateTax(ConnectApi.CalculateTaxRequest calculateTax)`



#### Parameters

- _calculateTax_

    - : Type: [`ConnectApi.CalculateTaxRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-calculate-tax.md)

      Represents a request to calculate tax for one or more line items.

#### Return Value

Type: [`ConnectApi.CalculateTaxResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-calculate-tax-output.md)

