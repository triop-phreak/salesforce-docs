---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abf6b064293226ec4dbe1b0daed131a5754197c9eee08b3fc16af6b053185996
title: Flexible Hierarchy Edit Node Relation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-edit-node-relations-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-edit-node-relations-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6f78e167aeea26d614500320d81c2fde84b3c5de712bcdff81dba0562eff15b
products:
  - Financial Services
---

# Flexible Hierarchy Edit Node Relation Input

Input representation of a node relation to edit in a flexible hierarchy.

## JSON Example




```nolang
{
  "id": "1aYxx0000004R04EAM",
  "referenceRelation": {
    "id": "07kxx0000004AcRAAU",
    "type": "AccountContactRelation"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|String|ID of the flexible hierarchy node relation to edit.|Required|68.0|
|`referenceRelation`|[Flexible Hierarchy Edit Reference Relation Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-edit-nodes-reference-relation-input.md)|Details of the reference relation to link the flexible hierarchy node relation to.|Optional|68.0|
