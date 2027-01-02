---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 798c7ddc7bc7ca0eb86e000236933990075a30742f4a0aae98a65151089c5401
title: Create Job List Visits Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_create_job_list_visits_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_create_job_list_visits_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cab0eb454a8bfc31be3bb596e4fd09785caecf3294f3fa60ceb36b34ad7605c3
products:
  - Consumer Goods
---
# Create Job List Visits Input

Input representation to create visits for assessment tasks.

## JSON Example

```
{
  "visitScheduleDate": "2026-08-17",
  "internalOrgUnitId": "0gJxx00000000srEAA",
  "assessmentTaskIds": [
    "a0Fxx0000000001AAA"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitScheduleDate`|String|Specifies the planning date in YYYY-MM-DD format. The date must be today or a future date in the calling user's time zone.|Required|68.0|
|`internalOrgUnitId`|String|Specifies the internal organization unit ID used to scope the query.|Required|68.0|
|`assessmentTaskIds`|String[]|Specifies the assessment task IDs used to scope visit creation.|Required|68.0|
