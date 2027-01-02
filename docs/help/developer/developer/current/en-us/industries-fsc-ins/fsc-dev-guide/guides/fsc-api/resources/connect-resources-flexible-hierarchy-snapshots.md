---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 948be721fec76fce219b3d012bd5226568bba77604c19fcbd42c271fa7082301
title: Flexible Hierarchy Snapshots (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-snapshots.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-snapshots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58d97a5acc6db9d3018d08d79bff1150c53acacf4548e9e39448a34e3099260c
products:
  - Financial Services
---

# Flexible Hierarchy Snapshots (GET)

Get a paginated list of snapshots for a specific flexible hierarchy. Each snapshot represents the hierarchy's structure as it existed when it was captured, and includes metadata such as the captured date, version number, and node count.

## Resource


```nolang
/connect/flexible-hierarchies/HIERARCHY_ID/snapshots
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY/snapshots
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy whose snapshots you want to retrieve.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`snapshotDate`|String|Date to get snapshots captured on the specified date. The date must be in YYYY-MM-DD format. If no snapshot exists on the specified date, the API returns snapshots from the closest earlier date with available snapshots. Empty if no snapshots were captured on or before the specified date.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Snapshots Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-snapshot-list.md)

