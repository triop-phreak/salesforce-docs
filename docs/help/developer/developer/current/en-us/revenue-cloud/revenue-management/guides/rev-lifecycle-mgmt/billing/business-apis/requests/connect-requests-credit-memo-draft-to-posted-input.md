---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f97105a140af5cac2bd77b122431b897c7e44c939d208752eaec87cd016e82d2
title: Credit Memo Draft to Posted Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-draft-to-posted-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-draft-to-posted-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4298f158f6a7be5c5dc3cc0adbbb3caa1e75d9e7010dbbd7c8000b76ae63b11d
products:
  - Revenue Cloud
---

# Credit Memo Draft to Posted Input

Input representation of the request to post a draft credit memo.

## JSON Example


```nolang
{
"creditMemoIds": ["50gDU00000001MnYAI"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlationId`|String|Splunk correlation ID to use to track messages that are related to the request and logged in Splunk by the different services involved in the request. If not specified, the service creates a random Universally Unique Identifier (UUID).|Optional|65.0|
|`creditMemoIds`|String[]|ID of the credit memo record in `Draft` status to be posted. You can post one draft credit memo per API request.|Required|65.0|

