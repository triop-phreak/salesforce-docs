---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1961c871c0850049ef1fb681ab797bb24638fc88eda0e3c39705d7307e6656b5
title: Flexible Hierarchy by ID (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-by-id.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 036c905ad654ff7336fa79b82d6919a725465f85de74fa7154e367cb6f364661
products:
  - Financial Services
---

# Flexible Hierarchy by ID (GET)

Get the details of a node in a flexible hierarchy, including its child nodes, ancestor nodes, and the relations between them.

The response is centered on one context node. Specify `nodeId` to load that node. If you don't specify `nodeId`, the hierarchy's root node is used. Pagination and sort parameters apply to that node's direct children.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy to get the node details for.|Required|68.0|

## Query Parameters for GET



|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`context`|String|Viewer context that determines which fields are returned. Valid values are: `graph` and `grid`. The default value is `graph`.|Optional|68.0|
|`nodeId`|String|ID of the flexible hierarchy node to center on. When omitted, the hierarchy's root node is used.|Optional|68.0|
|`offset`|Integer|Number of child nodes to skip before returning results. The minimum value is `0`. The default value is `0`.|Optional|68.0|
|`pageSize`|Integer|Maximum number of child nodes to return on a page. The minimum value is `1`. The default value is `20`.|Optional|68.0|
|`sortField`|String|Field to sort the child nodes by.|Optional|68.0|
|`sortOrder`|String|Order of sorting the child nodes. Valid values are: `asc` and `desc`. The default value is `asc`.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Node Details Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-node-details.md)
