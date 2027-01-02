---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d3f97a2c233a2d2067cd5e99577f5a3b460f8f3da1fac3bb41cc766e2d8281b
title: Standalone Credit Memo (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-create-a-standalone-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-create-a-standalone-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7f235560d999bc14914505abb1bf7d3bd89d9d3a0d3fe5f53cee692976db491
products:
  - Revenue Cloud
---

# Standalone Credit Memo (POST)

Create a credit memo without applying it to an invoice. You can credit the invoice at a later date.

In the API request, specify the credit memo header information, charge parameters, adjustment parameters, and tax parameters. A credit memo requires at least one credit memo line. The credit memo line can be a charge or an adjustment.

Specify the credit memo lines that you want as lists of charges and adjustments. Each credit memo line must be related to a product.

## Special Access Rules

You need the Credit Memo Operations User permission set to use this API.

## Resource


```nolang
/commerce/invoicing/credit-memos/actions/generate
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/credit-memos/actions/generate
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This example shows a sample request with the `Ignore` tax strategy.


```nolang
{
  "billingAccountId": "001j000000WCFB800x",
  "type": "Posted",
  "description": "Standalone credit memo with ignored tax.",
  "currencyIsoCode": "USD",
  "taxStrategy": "Ignore",
  "charges": [
    {
      "chargeAmount": 100,
      "productId": "01tR0000000njDiIAI"
    }
  ]
}
```

This example shows a sample request with the `ManualOverride` tax strategy.


```nolang
{
  "billingAccountId": "001DU000001nhoPYAQ",
  "description": "creditmemo-1",
  "currencyIsoCode": "USD",
  "taxStrategy": "ManualOverride",
  "charges": [
    {
      "productId": "01tDU000000EpKkYAK",
      "chargeAmount": 1000,
      "taxes": [
        {
          "taxAmount": 7.25,
          "taxCode": "CA-94121",
          "taxName": "CALIFORNIA",
          "taxRate": 0.25
        }
      ]
    }
  ]
}
```

This example shows a sample request with the `Calculate` tax strategy for a charge line.


```nolang
{
  "billingAccountId": "001DU000001nhoPYAQ",
  "description": "Standalone Credit Memo",
  "type": "Posted",
  "currencyIsoCode": "USD",
  "taxStrategy": "Ignore",
  "charges": [
    {
      "productId": "01tR0000000njDiIAI",
      "chargeAmount": 10,
      "taxStrategy": "Calculate",
      "treatmentId": "1ttxx00000001VZAAY"
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billTo​ContactId`|String|Contact related to the credit memo.|Optional|62.0|
|`billing​AccountId`|String|ID of the account that the credit is issued to.|Required|62.0|
|`charges`|[Standalone Credit Memo Charge Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-standalone-credit-memo-charge-input.md)[]|Charge lines of the credit memo. Requires at least one charge line.|Required|62.0|
|`currency​IsoCode`|String|ISO code currency of the new credit that’s issued.|Optional|62.0|
|`custom​Fields`|Map|Custom field values on the credit memo record, as key-value pairs.|Optional|68.0|
|`description`|String|Description for the new credit that’s issued.|Optional|62.0|
|`effective​Date`|String|Effective date of the credit memo. If the value isn’t specified, then it’s null.|Optional|62.0|
|`external​Reference`|String|ID of the external reference for the credit memo.|Optional|62.0|
|`externalReference​Data​Source`|String|Source of the external reference for the credit memo.|Optional|62.0|
|`taxEffective​Date`|String|Effective date of the credit memo tax. If the value isn’t specified, then it’s null.|Optional|62.0|
|`tax​Strategy`|String|Specifies how tax lines must be created for the standalone credit memos.|Required|62.0|
|`type`|String| |Optional|62.0|

Valid values are:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `Manual Override`—Specifies that the provided tax values must be considered for taxes.
-   `Calculate`—Specifies that tax must be calculated by using the API.

## Response Body for POST

[Revenue Async Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-revenue-async-output.md)

