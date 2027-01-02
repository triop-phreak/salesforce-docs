---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c9421bf80b77627e2ac0ec730c34b47e0de6be750c598c189c896a164c2e44e
title: Flexible Hierarchy Search (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88ecf98570d4f80bcab793820e1de717e7d6cef2bfa796e8d5e9b385fd8488cd
products:
  - Financial Services
---

# Flexible Hierarchy Search (GET)

Search the nodes in a flexible hierarchy to find the nodes by the name of their reference record, filtered by object type.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/actions/search
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWxx0000004FH1EAM/actions/search?searchQuery={text}&entityType={objectApiName}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy to search within.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`entityType`|String|API name of the object whose nodes to search.|Required|68.0|
|`searchQuery`|String|Text to search in the name of the reference records of the flexible hierarchy nodes.|Required|68.0|

## Response Body for GET

[Flexible Hierarchy Search](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-search.md)
