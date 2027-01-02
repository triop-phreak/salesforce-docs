---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51530ddb961865bc35924ae73b1be21fcef4174c42d6e698565486fc16e8ea72
title: Void Posted Credit Memo (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-void-posted-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-void-posted-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2458bef2bb02f6cbc05076b332b4d290790a8673a039b5f8a58f8b981db55aa
products:
  - Revenue Cloud
---

# Void Posted Credit Memo (POST)

Void a credit memo in posted state.

The API response returns a unique identifier. In case of any asynchronous errors, a RevenueTransactionErrorLog record is created.

## Resource


```nolang
/commerce/billing/credit-memos/{creditMemoId}/actions/void
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/billing/credit-memos/{50gVB0000003khRYAQ}/actions/void
```

## Available Version

66.0

## HTTP Methods

POST

## Path Parameter for POST

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`creditMemoId`|String|ID of the posted credit memo to be voided.|Required|66.0|

## Request Body for POST

As this API accepts a credit memo ID as a path parameter in the URL, specify an empty request body.

## Response Body for POST

[Void Posted Credit Memo](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-void-posted-credit-memo-output.md)

