---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3e3f5b6efb8bba635b35eb09227e684ff8c825d36bdd8fd60da66a3d63b2dd3
title: Inventory Actions Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/responses/connect-responses-inventory-actions-result.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-responses-inventory-actions-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d87ea29d3f22d2f5c20d59e3ec2987af7d6aa0d86dd381a4c5329b30036e4b5a
products:
  - Automotive
---

# Inventory Actions Result

Output representation of the results for the vehicle inventory transfer action search.

## Sample Response


```nolang
{
  "errors": {},
  "results": {
    "0jRxx00000000rG": "0Luxx0000004Cc4CAE",
    "0jRxx00000000sr": "0Luxx0000004Cc4CAE"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|Map\<String, String>|Details of the error message returned if the request failed to retrieve the product transfer action.|Small, 59.0|59.0|
|`results`|Map\<String, String>|Details of the retrieved product transfer records.|Small, 59.0|59.0|

