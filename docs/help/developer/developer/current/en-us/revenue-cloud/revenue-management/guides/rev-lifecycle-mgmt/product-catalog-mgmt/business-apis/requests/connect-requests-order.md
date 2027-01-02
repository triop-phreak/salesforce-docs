---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd35f1f35300dfe2d43c8310d1dbd669ff5355080300e0b394a9b195f4904dd1
title: Order Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-order.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9b194694cdc7635785c839a1da1d7f249684bb75565e2c230422117613c3332
products:
  - Revenue Cloud
---

# Order Input

Input representation of the sort order item request.

**JSON Example**


```nolang
"sort":{
"orders":
[{
   "property": "name",
   "direction": "asc"
}]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`direction`|String|Direction to sort the list items, such as in ascending order or descending order.|Required|60.0|
|`property`|String|Property to use for the sorting of the list items.|Required|60.0|

