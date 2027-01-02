---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df7193abaf4d8ab7fd0fbd44b8d381e74e33ab603263fe9f386a61ded556c20d
title: Catalog Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-catalog-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-catalog-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72445a3b016388af54d829355af451ed418bc397b11fb08b1bbf6cb9a3961ac9
products:
  - Revenue Cloud
---

# Catalog Details Input

Input representation of the request to get the catalog details.

## JSON Example


```nolang
{
  "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
  "userContext": {
     "accountId": "001xx0000000001AAA",
     "contactId": "003xx00000000D7AAI"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique identifier value that’s attached to the requests and messages, and accepts references to a particular transaction or event chain.|Optional|60.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

