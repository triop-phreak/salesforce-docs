---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 525fe6b070376c7aaaf3da6d0f88e776be384f007690b26cbe236244b7019083
title: Unapply Credit Memo Line (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-credit-memo-line-level-unapply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-credit-memo-line-level-unapply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f4ba54e38e983d2227fd27c25e295047b59c933ec5ae2fec3ef6a15457df355
products:
  - Revenue Cloud
---

# Unapply Credit Memo Line (POST)

Unapply a credit memo line from an invoice line and return the invoice line and the credit memo line to their pre-application states.

## Special Access Rules

You need the Credit Memo Operations User permission set to use this API.

## Resource


```nolang
/commerce/invoicing/credit-memo-line-invoice-line/{creditMemoLineInvoiceLineId}/actions/unapply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/credit-memo-line-invoice-line/{4sGSG0000002kQ92AI}/actions/unapply
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`creditMemo​LineInvoice​LineId`|String|ID of the credit memo line invoice line record.|Required|62.0|

## Request Body for POST

**JSON Example**


```nolang
{
 "description": "Unapply a credit memo line from invoice line 1",
 "effectiveDate": "2024-07-01"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Explanation or reason for unapplying the credit memo line.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo line.|Optional|62.0|

## Response Body for POST

[Credit Memo Line Unapplied](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-credit-memo-line-unapplied.md)

