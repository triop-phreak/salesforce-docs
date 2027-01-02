---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0a1b68c18848c3c7ee3563582f3901f03b8727b77cf189270d72b534c94b26b
title: Flexible Hierarchy Job Run Items (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-job-run-items.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-job-run-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dc479916c38c6ef40ef54a60276b9dab69951558d67fd51bcd60223c39091f8
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Items (GET)

Get a paginated list of job run items that are associated with a job run. Use this API to review which root records succeeded or failed and to inspect error messages for failures.

## Resource


```nolang
/connect/flexible-hierarchies/job-runs/${jobRunId}/items
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/job-runs/1QGRG00000001AMA2/items
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`jobRunId`|String|18-character ID of the parent flexible hierarchy job run to get the child items for.|Required|68.0|

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|-------------------|-----------------|
|`offset`|Integer|Number of job run items to skip before returning the matching records. Specify a value from 0 through 2,000. The default value is `0`.|Optional|68.0|
|`pageSize`|Integer|Maximum number of job run items to return on a page. Specify a value from 1 through 200. The default value is `50`.|Optional|68.0|
|`sortField`|String|Field that's used to sort the returned job run items. The default value is `createdDate`.|Optional|68.0|
|`sortOrder`|String|Sort order of the job run items. Valid values are: `asc` (ascending) and `desc` (descending). The default value is `desc`.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Job Run Items Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-job-run-item-collection.md)

