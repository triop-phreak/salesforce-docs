---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92bdd14e85902cec0a798c113d1e47ee2c4db07dba3ff82e80c6bc38f40615b7
title: Flexible Hierarchy Job Runs (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-job-runs.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-job-runs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5207fe8bd66ecf4db8d48078640e5fe2cb6c9903860f83d903dcb3c8ec5a529d
products:
  - Financial Services
---

# Flexible Hierarchy Job Runs (GET)

Get a paginated list of job runs for the org's rule-based hierarchy generation jobs.

## Resource


```nolang
/connect/flexible-hierarchies/job-runs
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/job-runs
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`dateField`|String|Date field to filter the job runs based on job run date. The value must be one of the supported date fields in the job run resource. The default value is `createdDate`.|Optional|68.0|
|`endDate`|String|Date to get job runs whose `dateField` value is on or before this date. Specify the date in `YYYY-MM-DD` format. If not specified, no upper date limit is applied.|Optional|68.0|
|`offset`|Integer|Number of job runs to skip before returning the matching job runs. Specify a value from 0 through 2,000. The default value is `0`.|Optional|68.0|
|`pageSize`|Integer|Maximum number of job runs to return on a page. Specify a value from 1 through 200. The default value is `50`.|Optional|68.0|
|`sortField`|String|Field that's used to sort the returned job runs. The default value is `CreatedDate`.|Optional|68.0|
|`sortOrder`|String|Sort order of the job runs. Valid values are: `asc` (ascending) and `desc` (descending). The default value is `desc`.|Optional|68.0|
|`startDate`|String|Date to get job runs whose `dateField` value is on or after this date. Specify the date in `YYYY-MM-DD` format. If not specified, no lower date limit is applied.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Job Runs Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-job-run-collection.md)

