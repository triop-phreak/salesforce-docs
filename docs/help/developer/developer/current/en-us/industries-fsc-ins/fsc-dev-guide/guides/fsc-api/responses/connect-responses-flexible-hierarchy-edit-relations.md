---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2401c9931d3786881e332f249e6135f4ccc2904a0e11b398e664a39f8a1a145
title: Flexible Hierarchy Edit Relations Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-edit-relations.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-edit-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef814b44032e89899ac229e4b4e9d9e37975493041ae4b18a4a82294a23779e1
products:
  - Financial Services
---

# Flexible Hierarchy Edit Relations Response

Output representation of the status of a request to edit the node relations in a flexible hierarchy.

## JSON Example




```nolang
{
  "responseStatus": {
    "statusCode": 200,
    "message": "1 reference relation was updated."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the API request. The success message count is the number of items in `nodeRelations`.|Big, 68.0|68.0|
