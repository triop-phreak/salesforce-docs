---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2696e91d0f2f1355049c25439ea975663332e02e14f3590ec05c53b7157486f8
title: Flexible Hierarchy Structure (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-structure.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f3685c197d3e0235ff68c1ccd71fda10b2b8a3803f78c847f74431303b13a18
products:
  - Financial Services
---

# Flexible Hierarchy Structure (GET)

Get an indented text outline of the nodes in a flexible hierarchy, in breadth-first order from the root. Each page returns up to 2,000 nodes. The response doesn't include the node and relation details, the hierarchy configuration, or the summary rollups. To get the next page, specify the `nextOffset` value from the pagination details of the previous response in the `offset` query parameter.



## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/structure
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY/structure?offset=0
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`offset`|Integer|Number of nodes to skip from the root, in breadth-first order, before returning the next page of the outline. The value must be `0` or greater. To get the first page, omit this parameter or specify `0`. To get the next page, specify the `nextOffset` value from the previous response. The default value is `0`.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Structure Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-structure.md)
