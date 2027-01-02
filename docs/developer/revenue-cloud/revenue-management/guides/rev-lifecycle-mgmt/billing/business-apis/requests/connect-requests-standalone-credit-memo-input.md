---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b68139d19992ebb8f808a97223cdafdc3df9731f1a196c69315ca6692f4b4cca
title: Standalone Credit Memo Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-standalone-credit-memo-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-standalone-credit-memo-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9900886b818148762bb2e4c7cf440541017a5f67f1f4151ab128e1edc78b68a6
products:
  - Revenue Cloud
---

# Standalone Credit Memo Input

Input representation of the details required to create a standalone credit memo.

## JSON Example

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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billTo​ContactId`|String|Contact related to the credit memo.|Optional|62.0|
|`billing​AccountId`|String|ID of the account that the credit is issued to.|Required|62.0|
|`charges`|[Standalone Credit Memo Charge Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-standalone-credit-memo-charge-input.md)[]|Charge lines of the credit memo. Requires at least one charge line.|Required|62.0|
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

