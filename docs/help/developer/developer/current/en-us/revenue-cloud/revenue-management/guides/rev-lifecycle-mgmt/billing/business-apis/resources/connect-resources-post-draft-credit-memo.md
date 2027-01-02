---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aa73cd09599d3161cb1629fab7d4737ab1a0a1b3e485e90c4ec51f04f6c3b4c
title: Post a Draft Memo (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-post-draft-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-post-draft-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c3629e1951bff6e53976a7017ba798a815f04c1aa33e32e5d64db4cbf57a2dd
products:
  - Revenue Cloud
---

# Post a Draft Memo (POST)

Post a draft credit memo to a credit memo record for review and approval.

## Resource


```nolang
/commerce/invoicing/credit/collection/actions/post
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v65.0/commerce/invoicing/credit/collection/actions/post
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
"creditMemoIds": ["50gDU00000001MnYAI"]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlationId`|String|Splunk correlation ID to use to track messages that are related to the request and logged in Splunk by the different services involved in the request. If not specified, the service creates a random Universally Unique Identifier (UUID).|Optional|65.0|
|`creditMemoIds`|String[]|ID of the credit memo record in `Draft` status to be posted. You can post one draft credit memo per API request.|Required|65.0|

## Response Body for POST

[Credit Memo Post](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-credit-memo-post-output.md)

