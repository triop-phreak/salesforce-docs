---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66a0a35b1e39dc7f392dc24fbc924f854bcbc7282d53919acac9d5e599a76046
title: Flexible Hierarchy Summary Rollups (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-summary-rollups.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-summary-rollups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52e407061cd9ed5fd4045e921a99c984c8919b94eb4ccb3c31376aab7cdb162
products:
  - Financial Services
---

# Flexible Hierarchy Summary Rollups (GET)

Get paginated summary rollup records for a flexible hierarchy and a rollup type. The records are returned in breadth-first order from the root of the hierarchy. Each page walks up to 2,000 nodes. To get the next page, specify the `nextOffset` value from the pagination details of the previous response in the `offset` query parameter.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/summary-rollups
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY/summary-rollups?nodeMeasureType=Credit&offset=0
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy whose summary rollup records you want to get.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`nodeMeasureType`|String|Type of rollup to return. The value must match a `nodeMeasureType` value in the `summaryRollupList` property of the flexible hierarchy configuration.|Required|68.0|
|`offset`|Integer|Number of nodes to skip from the root, in breadth-first order, before returning the next page of summary rollup records. The value must be `0` or greater. To get the first page, omit this parameter or specify `0`. To get the next page, specify the `nextOffset` value from the previous response. The default value is `0`.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Summary Rollups Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-summary-rollup-details.md)
