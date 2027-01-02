---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df07f74d1efb3651f190de61552da4b9c1140fe20d8faa88d8b2724341324222
title: Flexible Hierarchy Snapshot by Version (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-snapshot.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7492226cb2fb5e622a5869e91190a78044139f0532fb4b0e87d2001379c6ea5
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot by Version (GET)

Get a single snapshot version of a flexible hierarchy, including its captured nodes and relationships. Use this API to load the full tree for a specific version selected from the snapshot history.

The response is centered on one captured node. Specify `nodeId` to load that node. If you don't specify `nodeId`, the snapshot's root node is used. Pagination and sort parameters apply to that node's direct children.

## Resource


```nolang
/connect/flexible-hierarchies/HIERARCHY_ID/snapshots/VERSION_NUMBER
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY/snapshots/3
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy associated with the snapshot.|Required|68.0|
|`versionNumber`|String|Version number of the snapshot to get the snapshot details for. Specify a positive integer.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`nodeId`|String|ID of the snapshot node to center on. When omitted, the snapshot's root node is used.|Optional|68.0|
|`offset`|Integer|Number of snapshot nodes to skip before returning results. The default value is `0`.|Optional|68.0|
|`pageSize`|Integer|Maximum number of snapshot nodes to return on a page. The minimum value is `1`. The default value is `20`.|Optional|68.0|
|`sortField`|String|Field to sort the child nodes by.|Optional|68.0|
|`sortOrder`|String|Order of sorting the child nodes. Valid values are: `asc` and `desc`. The default value is `asc`.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Snapshot Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-snapshot.md)

