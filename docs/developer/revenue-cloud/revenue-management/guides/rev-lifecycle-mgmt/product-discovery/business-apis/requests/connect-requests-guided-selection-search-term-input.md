---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b8cb0d3f1bd42e46484f294ba297e3eda9aba63cc20abaea1a07fbb64e765f8
title: Guided Selection Search Term Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-guided-selection-search-term-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-guided-selection-search-term-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9839cd21e46418360a8a7e53e3c2b766f0646f9f6d460a408dca442e02b4ad86
products:
  - Revenue Cloud
---

# Guided Selection Search Term Input

Input representation of the search terms of a guided selection.

## JSON Example


```nolang
  "searchTerms": [
    {
      "term": "IPhone",
      "tags": [
        "deviceType",
        "mobile"
      ]
    },
    {
      "term": "4GB",
      "tags": [
        "RAM"
      ]
    },
    {
      "term": "64GB",
      "tags": [
        "Storage"
      ]
    }
  ]
```

## Properties

|Name| |Type|Description|Required or Optional|Available Version|
|----|--|----|-----------|--------------------|-----------------|
|`tags`| |String[]|Search term tags for the guided selection.|Optional|62.0|
|`term`| |String|Search term for the guided selection.|Required|62.0|

