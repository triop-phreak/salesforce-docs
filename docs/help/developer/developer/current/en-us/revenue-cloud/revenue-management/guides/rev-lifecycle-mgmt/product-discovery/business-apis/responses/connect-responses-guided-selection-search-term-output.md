---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88b243dc4a1e7431945a8d4aa460639a78dc900a40dc4461ea71f7177372d763
title: Guided Selection Search Term
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-guided-selection-search-term-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-guided-selection-search-term-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c90133034a771201339c24e35fb39e2851a9a319280aeb1754326cebb94027d5
products:
  - Revenue Cloud
---

# Guided Selection Search Term

Output representation of the search term details for a guided selection.

## JSON Example


```nolang
{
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
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`tags`|String[]|Search term tags for the guided selection.|Small, 62.0|62.0|
|`term`|String|Search term value for the guided selection.|Small, 62.0|62.0|

