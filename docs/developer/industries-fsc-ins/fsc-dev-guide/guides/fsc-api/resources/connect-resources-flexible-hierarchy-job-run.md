---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dbe808fb2afb1816d0bd02e6f5a773965512eaa7e4834e4aced76e4aef472ac
title: Flexible Hierarchy Job Run by ID (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-job-run.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-job-run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 984df7f2bea31a06d98a3c372d43e487b69bd8da91d2a8ea9f6f22ebd4f39aef
products:
  - Financial Services
---

# Flexible Hierarchy Job Run by ID (GET, DELETE)

Get the details of a rule-based hierarchy generation job run or delete a job run by job run ID.

## Resource


```nolang
/connect/flexible-hierarchies/job-runs/${jobRunId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/job-runs/1QGRG00000001AMA2
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET, DELETE

## Path Parameter for GET and DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`jobRunId`|String|ID of the flexible hierarchy job run.|Required|68.0|

## Response Body for GET

[Flexible Hierarchy Job Run Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-job-run.md)

## Response Body for DELETE

[Flexible Hierarchy Job Run Delete Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-job-run.md)

