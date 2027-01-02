---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bda8bb11a4e9b53d623e472d127a7535fe106d4a2f55fccb30219f9da0f390d1
title: Flexible Hierarchy Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58a1cd22b23098251b985fd9e9d3678aa3a1b6f8f48b87e8cd488e1e62b875c2
products:
  - Financial Services
---

# Flexible Hierarchy Search

Output representation of the flexible hierarchy nodes or snapshot nodes that match the search text, along with the status of the request.

## JSON Example


```nolang
{
  "matchingNodes": [
    {
      "nodeId": "1aXxx0000004N03EAM",
      "referenceRecord": {
        "id": "001xx000004TmiQAAS",
        "name": "Acme Corporation",
        "type": "Account"
      }
    }
  ],
  "responseStatus": {
    "statusCode": 200,
    "message": "We found 1 node that match your search text."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`matchingNodes`|[Flexible Hierarchy Search Node](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-search-node.md)[]|Nodes that match the search text. Each node includes its ID and its reference record.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|HTTP status code and message for the request.|Big, 68.0|68.0|

