---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1188ca4569bdb5f38d7e674c388a689b538c7d528e56281ed4121921ddf92f5
title: Flexible Hierarchy Snapshot Capture Context Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-capture-context.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-capture-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d8f7df7ac0fb5807f6e02dddba5d5c13c75401cb55ea7b0a6c09f4ef0684437
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Capture Context Details

Details that record how a flexible hierarchy snapshot was captured.

## JSON Example


```nolang
{
  "accessModel": "reResolveInUserContext",
  "runAsIntegrationUser": false
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accessModel`|String|Read contract model that's used when the snapshot was captured, such as `reResolveInUserContext`.|Big, 68.0|68.0|
|`runAsIntegrationUser`|Boolean|Indicates whether the snapshot was captured with elevated integration-user access (`true`) or not (`false`).|Big, 68.0|68.0|

