---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e1074800850cd3fceb23ff704c417dbedb21f8e4f7014b9ded4f8fd48b4aa46
title: TMFTMForumDeleteCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumDeleteCatalog.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumDeleteCatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7dd5bf2b543523a5eee3a15b692ca941a04a823040be571f84e013a3d933292
products:
  - Communications
---
# TMFTMForumDeleteCatalog

This IP contains DELETE implementation of TMF620 Catalog.

## Input JSON

```@json
{
  "id": "70d6c8b6-e817-c977-6413-db43087a9a17"
}
```

## Output JSON

Status code is 204 and no response body.
No response body in success case.

## Usage

This IP calls the [TMFOpenAPICatalogService.invokeMethod](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPICatalogService.md) Apex method.
