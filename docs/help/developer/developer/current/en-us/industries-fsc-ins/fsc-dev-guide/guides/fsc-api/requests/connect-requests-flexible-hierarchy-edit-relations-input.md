---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82d79260614947c83255fac10bc574e94aa85562222c7e1659a236ea442c6faa
title: Flexible Hierarchy Edit Relations Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-edit-relations-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-edit-relations-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fffdcecfff1b7e2e140a6a8b55a1890b4340711492947ec5cd9f024c52133d38
products:
  - Financial Services
---

# Flexible Hierarchy Edit Relations Input

Input representation to edit the node relations in a flexible hierarchy.

## JSON Example




```nolang
{
  "nodeRelations": [
    {
      "id": "1aYxx0000004R04EAM",
      "referenceRelation": {
        "id": "07kxx0000004AcRAAU",
        "type": "AccountContactRelation"
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nodeRelations`|[Flexible Hierarchy Edit Node Relation Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-edit-node-relations-input.md)[]|List of node relations whose reference relations to edit.|Required|68.0|
