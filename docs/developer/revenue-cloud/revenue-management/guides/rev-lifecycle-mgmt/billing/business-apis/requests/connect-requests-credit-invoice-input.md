---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 378dfde45e4da2c267d531ed2476482a4a5b6bc869aec1103041a90dbce3fe59
title: Credit Invoice Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-invoice-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-invoice-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9452805ecf4416e88845a8cba23584b7aa05dc3822293793a36b2b7b133174fb
products:
  - Revenue Cloud
---

# Credit Invoice Input

Input representation of the details of the request to create a credit memo.

## JSON Example

This example shows a sample request with the `Calculate` tax strategy.


```nolang
{
  "type": "POSTED",
  "taxStrategy": "Calculate",
  "taxEffectiveDate": "2024-07-20",
  "effectiveDate": "2024-07-20",
  "description": "Credit Invoice",
  "invoiceLines": [
    {
      "invoiceLineId": "5TVR00000004SiqOBE",
      "amountToCredit": 5
    }
  ]
}
```

This example shows a sample request with the `CopyFromInvoiceLine` tax strategy.


```nolang
{
  "type": "POSTED",
  "taxStrategy": "CopyFromInvoiceLine",
  "effectiveDate": "2020-05-22",
  "description": "Credit Invoice",
  "invoiceLines": [
    {
      "invoiceLineId": "5TVR00000004SiqOBE",
      "amountToCredit": "5",
      "taxStrategy": "CopyFromInvoiceLine"
    }
  ]
}
```

This example shows a sample request with the `ManualOverride` and `CopyFromInvoiceLine` tax strategies.


```nolang
{
  "type": "POSTED",
  "taxStrategy": "ManualOverride",
  "taxEffectiveDate": "2021-08-01",
  "effectiveDate": "2021-08-01",
  "description": "Credit issued because product was malfunctioning.",
  "invoiceLines": [
    {
      "invoiceLineId": "5TVR00000004SiqOBE",
      "amountToCredit": 100,
      "taxStrategy": "ManualOverride",
      "taxEffectiveDate": "2021-08-01T21:22:41.000Z",
      "taxes": [
        {
          "taxAmount": 15,
          "taxName": "abc",
          "taxCode": "taxCode",
          "taxRate": 7
        }
      ],
      "addresses": {
        "billingAddress": {
          "street": "1 Market St #300",
          "city": "San Francisco",
          "state": "CA",
          "country": "US",
          "postalCode": "94105",
          "latitude": "37.789901",
          "longitude": "-122.396923"
        },
        "shippingAddress": {
          "street": "415 Mission St",
          "city": "San Francisco",
          "state": "CA",
          "country": "US",
          "postalCode": "94105",
          "latitude": "37.789901",
          "longitude": "-122.396923"
        }
      }
    },
    {
      "invoiceLineId": "5TVR00000004SiqOAE",
      "amountToCredit": 200,
      "taxStrategy": "CopyFromInvoiceLine"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Description for the credit memo to be created.|Optional|62.0|
|`effective​Date`|String|Date when the credit memo takes effect.|Optional|62.0|
|`invoice​Lines`|[Credit Invoice Line Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-invoice-line-input.md)[]|List of the invoice lines to be credited. The invoice line IDs must be related to the invoice ID specified in the API request. If invoice lines aren’t specified, the API request results in an error.|Required|62.0|
|`taxEffective​Date`|String|Date when the tax takes effect to recalculate the taxes.|Optional|62.0|
|`tax​Strategy`|String| |Required|62.0|
|`type`|String| |Optional|62.0|

Supported values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `ManualOverride`—Specifies that the provided tax values must be considered for taxes.
-   `CopyFromInvoiceLine`—Specifies that tax values must be copied from the invoice line.
-   `Calculate`—Specifies that tax must be calculated by using the API.

