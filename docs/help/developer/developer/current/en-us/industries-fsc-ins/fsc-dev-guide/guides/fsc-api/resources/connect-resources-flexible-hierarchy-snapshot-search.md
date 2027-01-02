---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d06c528b296cf765e1d00197361bcc9de42b977aab50fd47e3f7fb3efa4db04
title: Flexible Hierarchy Snapshot Search (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-snapshot-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-snapshot-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83cf1b8a35567a5f8c8952fc6211276775135a314553aba40b912a2332357b0
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Search (GET)

Search the nodes in a specific flexible hierarchy snapshot version to find the nodes by display name, filtered by object type.

The search is limited to the snapshot version that you specify. Each result is a captured node whose display name matches `searchQuery`. Set `entityType` to the API name of the object type to search nodes for, or to `all` to search nodes of all object types.

## Resource


```nolang
/connect/flexible-hierarchies/HIERARCHY_ID/snapshots/VERSION_NUMBER/actions/search
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY/snapshots/3/actions/search?searchQuery={text}&entityType={objectApiName}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy that the snapshot belongs to.|Required|68.0|
|`versionNumber`|String|Version number of the snapshot to search within.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`entityType`|String|API name of the object whose snapshot nodes to search. Specify `all` to search all objects within the specified snapshot version.|Required|68.0|
|`searchQuery`|String|Text to search in the node name field of the snapshot.|Required|68.0|

## Response Body for GET

[Flexible Hierarchy Search](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-search.md)

