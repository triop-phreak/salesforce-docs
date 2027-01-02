---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a26ee020afcfb38e347ef5d1eca793aec13ba7db524b3510e26f21b5331dccea
title: Flexible Hierarchy Delete Nodes Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-delete-flexible-hierarchy-nodes.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-delete-flexible-hierarchy-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07dedf4f86d908461d15ed72ee8e4a557abb06407617eef6e6e8c41094d77ba4
products:
  - Financial Services
---

# Flexible Hierarchy Delete Nodes Response

Output representation of the status of a request to delete nodes from a flexible hierarchy.

## JSON Example




```nolang
{
  "responseStatus": {
    "statusCode": 200,
    "message": "2 nodes were deleted from the hierarchy."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the API request. The success message count includes all descendants that get deleted along with the nodes you list.|Big, 68.0|68.0|
