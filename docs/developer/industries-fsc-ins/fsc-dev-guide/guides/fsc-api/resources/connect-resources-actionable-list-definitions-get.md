---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2683339bfe3dd87f401af40f49dcf21266c5b7da9d2b8e4cd59ead1a85e50a0
title: Actionable List Definitions (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-actionable-list-definitions-get.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definitions-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a187065e2c655adbe265f3d45a42be0fe09d09c7cc137eb2a2cb7f58e29f5286
products:
  - Financial Services
---

# Actionable List Definitions (GET)

Get actionable list definitions. You can filter by ID, source type, or search term and page through the results.

## Resource


```nolang
/connect/actionable-list-definitions
```

## Available Version

68.0

## HTTP Methods

GET

## Query Parameters for GET

|Parameter Name|Type|Description|Required|
|--------------|----|-----------|--------|
|`id`|String|ID of the actionable list definition to get the details for.|Optional|
|`pageLimit`|Integer|Maximum number of actionable list definitions to return. Valid values are from 1 through 2,000.|Optional|
|`offset`|Integer|Number of records to skip before returning results. Used for pagination. Valid values are from 0 through 2,000.|Optional|
|`sourceType`|String|Type of the data source to get the actionable list definitions for.|Optional|
|`searchTerm`|String|Reference name used to filter actionable list definitions by source object name. Enter at least three characters of the source object name to find matching definitions.|Optional|

## Response Body for GET

[Actionable List Definitions Get](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-actionable-list-definitions-get.md)

