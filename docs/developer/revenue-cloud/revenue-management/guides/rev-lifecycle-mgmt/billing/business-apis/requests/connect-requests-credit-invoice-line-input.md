---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c25f42a5401ac2e6cc4f26d1cf2ba4d29491f0497deed3b53631b320d70d3d7c
title: Credit Invoice Line Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-invoice-line-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-invoice-line-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c9869d14179ee5e4f47ac0d467ffaed9bcc8db8632b42e37dff3f6555bcd412
products:
  - Revenue Cloud
---

# Credit Invoice Line Input

Input representation of the details of the invoice lines to be credited.

## JSON Example


```nolang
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addresses`|[Credit Memo Addresses Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-addresses-input.md)[]|Addresses to be created manually for this invoice line and the overridden tax lines. These addresses are only applicable if this invoice line is using the `ManualOverride` tax strategy.|Optional|62.0|
|`amountTo​Credit`|Double|Amount to be credited from this invoice line.|Required|62.0|
|`invoice​LineId`|String|ID of the invoice line record to be credited. The invoice line ID must be related to the invoice ID specified in the API request.|Required|62.0|
|`isTaxOnly​Credit`|Boolean|Indicates whether the applicable tax amount is credited for the charge or adjustment amount (`true`), or the applicable tax amount is credited along with the charge or adjustment amount (`false`). The default value is `false`.|Optional|62.0|
|`taxEffective​Date`|String|Date when the tax takes effect and the invoice line is credited.|Optional|62.0|
|`tax​Strategy`|String|Tax strategy for crediting the invoice line. This tax strategy takes precedence over the `taxStrategy` property value specified in the [Credit Invoice Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-invoice-input.md).|Optional|62.0|
|`taxes`|[Credit Invoice Line Tax Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-invoice-line-tax-input.md)[]|List of tax lines to be created manually for this invoice line.|Required if the `taxStrategy` property value is `ManualOverride`.|62.0|

Valid values are:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `ManualOverride`—Specifies that the provided tax values must be considered for taxes.
-   `CopyFromInvoiceLine`—Specifies that tax values must be copied from the invoice line.
-   `Calculate`—Specifies that tax must be calculated by using the API.

