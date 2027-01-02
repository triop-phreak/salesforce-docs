---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3272052fc25c02667c0e3aa7eff77a85ccb981925ea9d85025770986c177f184
title: Flexible Hierarchy Add Nodes Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-add-nodes.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-add-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a6032384008a896dc44aa73e76b59392f4b0b822febd379f6f2ac87d609782d
products:
  - Financial Services
---

# Flexible Hierarchy Add Nodes Response

Output representation of the result of adding nodes and relations to a flexible hierarchy.

## JSON Example




```nolang
{
  "responseStatus": {
    "statusCode": 201,
    "message": "Nodes successfully added to hierarchy."
  },
  "nodesAdded": [
    {
      "nodeId": "1aXxx0000004N06EAM"
    }
  ],
  "relationsAdded": [
    {
      "nodeRelationId": "1aYxx0000004R05EAM"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`nodesAdded`|[Flexible Hierarchy Added Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-added-node.md)[]|List of flexible hierarchy nodes that are created.|Big, 68.0|68.0|
|`relationsAdded`|[Flexible Hierarchy Added Relation Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-added-relation-output.md)[]|List of flexible hierarchy node relations that are created.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|HTTP status code and a success or error message for the operation.|Big, 68.0|68.0|
