---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6afbe9aa8d5d38ee1d1ea1ae8f64e53bbaabf58e2ac82e11967ce42131a8e6f2
title: Flexible Hierarchy Root Record Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-root-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-root-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae3420a43eb92cbb0339a6aeba0ba3669109d43b2b959e1135159278f6350ee3
products:
  - Financial Services
---

# Flexible Hierarchy Root Record Details

Output representation of a root record details that matches the root filter on a relationship graph definition.

## JSON Example


```nolang
{
  "id": "001xx000003GZ39AAG",
  "name": "PID8 5-Level Hierarchy"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the root record.|Big, 68.0|68.0|
|`name`|String|Name of the root record. If no name is available, this value is the record ID.|Big, 68.0|68.0|

