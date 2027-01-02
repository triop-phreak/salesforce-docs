---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02ae3350b96d11ed6faef410850bbf637305b3c30b5efadebb1d68efea2b012c
title: Unapply Credit Memo (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-credit-memo-invoice-application-unapply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-credit-memo-invoice-application-unapply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36c74f67042d3b68a9e80d89e766e66d848115a622d69da6a6b25dedd1801b70
products:
  - Revenue Cloud
---

# Unapply Credit Memo (POST)

Unapply a credit memo from an invoice and return the invoice and the credit memo to their pre-application states.

Use this resource if an error occurred when a credit is issued. For example, if an incorrect credit memo is applied to an invoice, or if a credit memo is created for an incorrect amount, use this resource to unapply the credit memo.

## Special Access Rules

You need the Credit Memo Operations User permission set to use this API.

## Resource


```nolang
/commerce/invoicing/credit-memo-inv-applications/{creditMemoInvApplicationId}/actions/unapply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/credit-memo-inv-applications/{4sFSG000002nxPB2AY}/actions/unapply
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`creditMemo​InvApplication​Id`|String|ID of the credit memo invoice application.|Required|62.0|

## Request Body for POST

**JSON Example**


```nolang
    {
      "description": "Unapply credit memo from invoice to revert an error",
      "effectiveDate": "2024-07-01"
    }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Explanation or reason for unapplying the credit memo.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo.|Optional|62.0|

## Response Body for POST

[Credit Memo Unapply](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-credit-memo-unapply-output.md)

