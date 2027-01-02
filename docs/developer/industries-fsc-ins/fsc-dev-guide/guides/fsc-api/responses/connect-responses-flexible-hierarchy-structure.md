---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3855501898eb6b77dd7ded3562057d6c87c1c7239e5d132c6e6bd6daa82d3f9
title: Flexible Hierarchy Structure Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-structure.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 692f23d3f69cfb253fb698a6ee7a74e4dbcaeb802f210f461e0208b21b1f4e8b
products:
  - Financial Services
---

# Flexible Hierarchy Structure Response

Output representation of the text outline of the nodes in a flexible hierarchy, in breadth-first order from the root.

## JSON Example


```nolang
{
  "pagination": {
    "hasNext": false,
    "returnedNodes": 18,
    "totalNodes": 18
  },
  "structureOutline": "Acme (Account)\n  Global Media (Account)\n  Howard Jones (Contact)\n  Edward Stamos (Contact)\n  Leanne Tomlin (Contact)\n  Acme - 200 Widgets (Opportunity)\n  Acme - 600 Widgets (Opportunity)\n  Acme - 1,200 Widgets (Opportunity)\n    salesforce.com (Account)\n    Carole White (Contact)\n    Jon Amos (Contact)\n    Geoff Minor (Contact)\n    Global Media - 400 Widgets (Opportunity)\n      Marc Benioff (Contact)\n      salesforce.com - 500 Widgets (Opportunity)\n      salesforce.com - 5000 Widgets (Opportunity)\n      salesforce.com - 1,000 Widgets (Opportunity)\n      salesforce.com - 2,000 Widgets (Opportunity)"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`pagination`|[Flexible Hierarchy Structure Pagination Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-structure-pagination.md)|Pagination details of the breadth-first window of the outline.|Big, 68.0|68.0|
|`structureOutline`|String|Indented text outline of the hierarchy nodes on this page, in breadth-first order. Each line starts with the name of the node's reference record followed by its object name. Use this outline to answer questions about the structure of the hierarchy.|Big, 68.0|68.0|
