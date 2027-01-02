---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfa471175e9da4ac1bf0f5c161a3fbf5a58f4e00ee0f538568080d2b378684e9
title: Flexible Hierarchy Pagination Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-paginated-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-paginated-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb7589e572f86ed0c8c176c4a5fae8cc966afb334519720b63d6f9b547539fc7
products:
  - Financial Services
---

# Flexible Hierarchy Pagination Details

Pagination details for a page of child nodes in a flexible hierarchy response.

## JSON Example


```nolang
{
  "hasNext": false,
  "offset": 0,
  "pageSize": 1000,
  "totalChildNodes": 4
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasNext`|Boolean|Indicates whether the context node has more child nodes that aren't included in the response (`true`) or not (`false`).|Big, 66.0|66.0|
|`offset`|Integer|Number of child nodes skipped before returning the node details in this response.|Big, 66.0|66.0|
|`pageSize`|Integer|Maximum number of child nodes returned on a page.|Big, 66.0|66.0|
|`totalChildNodes`|Integer|Total number of child nodes that belong to the context node.|Big, 66.0|66.0|

