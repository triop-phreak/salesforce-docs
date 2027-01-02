---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f1149c4e4d0d8d820c8d7cae7d6d92131cb28ad172979159fc8c4490a860d96
title: Standalone Credit Memo Charge Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-standalone-credit-memo-charge-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-standalone-credit-memo-charge-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91c7281b8a9cb043de8180264a43b2c4fa5aad1aaad501a178146437cf1c8b14
products:
  - Revenue Cloud
---

# Standalone Credit Memo Charge Input

Input representation of the details of the charge lines of a credit memo.

## JSON Example


```nolang
  "charges": [
    {
      "chargeAmount": 100,
      "productId": "01tR0000000njDiIAI"
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addresses`|[Credit Memo Addresses Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-addresses-input.md)|Details of the billing and shipping addresses.|Optional|62.0|
|`charge​Amount`|Double|Charge amount for the credit memo.|Required|62.0|
|`custom​Fields`|Map|Custom field values on each credit memo line in the charges list, as key-value pairs.|Optional|68.0|
|`description`|String|Description of the created credit memo charge line.|Optional|62.0|
|`endDate`|String|End date of the credit memo charge line.|Optional|62.0|
|`isTax​OnlyCredit`|Boolean|Indicates whether the credit is for tax only (`true`) or not (`false`).|Optional|62.0|
|`product​Id`|String|ID of the product record that the credit memo is issued on.|Optional|62.0|
|`product​Name`|String|Name of the product that the credit memo is issued on.|Optional|62.0|
|`startDate`|String|Start date of the credit memo charge line.|Optional|62.0|
|`taxEffective​Date`|String|Date from when the tax is applicable.|Optional|62.0|
|`taxes`|[Standalone Credit Memo Tax Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-standalone-credit-memo-tax-input.md)[]|List of credit memo tax lines.|Optional|62.0|
|`taxStrategy`|String|Tax strategy to be applied to this credit memo charge line, child treatment lines, and tax lines. You can override the tax strategy at the individual credit memo lines or tax lines level.|Optional|62.0|
|`treatment​Id`|String|ID of the tax treatment record that’s used to calculate tax.|Optional|62.0|

Valid values are:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `Manual Override`—Specifies that the provided tax values must be considered for taxes.
-   `Calculate`—Specifies that tax must be calculated by using the API.

