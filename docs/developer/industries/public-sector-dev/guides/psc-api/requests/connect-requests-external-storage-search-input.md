---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb34bc6b2833c06bee3efdd612a9795d535aed590f584921194733d46fbd735f
title: External Storage Search Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-external-storage-search-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-external-storage-search-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed1bc1a9720d3d1471bf5d206762ea6dc5df8992ab341b16cb33fa4ff4d56846
products:
  - Public Sector
---

# External Storage Search Input

Defines the query and optional filters used to search content stored in an external storage provider through the Lambda middleware.

## Root XML Tag

`<ExternalStorageSearchInput>`

## JSON Example


```nolang
{
  "searchQuery" : "quarterly revenue report",
  "contentDocumentIds" : [ "069RM000000ABC0" ],
  "additionalFilters" : { },
  "maxResults" : 25,
  "searchHandle" : null
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFilters`|Object|Provider-specific filters passed through to the Lambda middleware. Use this to supply filter criteria that the external provider understands.|Optional|68.0|
|`contentDocumentIds`|String[]|List of `ContentDocument` IDs that scopes the search to specific documents. Limited to 1,000 IDs. A `ContentDocument` ID must be 15 characters long.|Optional|68.0|
|`maxResults`|Integer|Maximum number of results to return per page. Must be between 1 and 100. Defaults to 100 when omitted.|Optional|68.0|
|`searchHandle`|String|Opaque pagination token from the `nextSearchHandle` value of a previous response. Pass it to fetch the next page of results.|Optional|68.0|
|`searchQuery`|String|Text of the search to run against the external provider. Must contain 1 to 4,096 characters and can't be empty.|Required|68.0|

