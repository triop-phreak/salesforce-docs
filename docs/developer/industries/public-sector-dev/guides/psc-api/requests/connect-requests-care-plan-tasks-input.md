---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97caffcae927009ac9a6828e070870c22c27aad375a3636023332e10102fa7e8
title: Care Plan Tasks Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-care-plan-tasks-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-tasks-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a9be25d40d14b6274cba88eceb358f3b3c08a6f54d491332f7c1eb67d127009
products:
  - Public Sector
---

# Care Plan Tasks Input

Input representation of the care plan tasks.

## Root XML Tag

`<CarePlanTasks>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adhocTasks`|[Care Plan Task Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-task-input.md)[]|List of adhoc tasks for a care plan.|Optional|56.0|
|`excludedTasks`|[Excluded Care Plan Task Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-excluded-care-plan-task-input.md)|List of tasks to be excluded for a care plan.|Optional|56.0|
|`tasks`|[Care Plan Task Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-task-input.md)[]|List of tasks assigned to a care plan.|Optional|56.0|

