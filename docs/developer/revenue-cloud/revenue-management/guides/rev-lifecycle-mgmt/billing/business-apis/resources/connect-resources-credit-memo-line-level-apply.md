---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a211783e53b8a0b2ed4bffb23420c5a63d357d79e3395936b7a66ff0217e08d7
title: Apply Credit Memo Line (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-credit-memo-line-level-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-credit-memo-line-level-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 678192437a3ef8a2e824d6abb7db05d84efb0b364e1821893b703e64260160f5
products:
  - Revenue Cloud
---

# Apply Credit Memo Line (POST)

Adjust or correct already issued invoices by applying an existing credit memo line to an invoice line.

## Special Access Rules

You need the Credit Memo Operations User permission set to use this API.

## Resource


```nolang
/commerce/invoicing/credit-memo-lines/{creditMemoLineId}/actions/apply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/credit-memo-lines/{9yxSG0000000LUHYA2}/actions/apply
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`creditMemo​LineId`|String|ID of the credit memo line record.|Required|62.0|

## Request Body for POST

**JSON Example**


```nolang

{
 "applyCreditDetails": [
 {
 "invoiceLineId": "5TVSG0000002ZJR4A2",
 "appliedAmount": 5,
 "description": "Apply to invoice line 1",
 "effectiveDate": "2024-07-01"
 },
 {
 "invoiceLineId": "5TVSG0000002ZJS4A2",
 "appliedAmount": 10,
 "description": "Apply to invoice line 2",
 "effectiveDate": "2024-07-01"
 }
 ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applyCredit​Details`|[Credit Memo Line Application Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-credit-memo-line-application-input.md)[]|List of one or more applications to apply the credit memo line for. Each application represents an invoice line that’s credited by using the balance of the specified credit memo line.|Required|62.0|

## Response Body for POST

[Credit Memo Line Applied](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-credit-memo-line-applied.md)

