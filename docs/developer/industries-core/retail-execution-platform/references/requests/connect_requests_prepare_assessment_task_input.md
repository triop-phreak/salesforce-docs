---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a01b73f983c65073ef2c167fda69a2223cb804cc844ccd57f5bae18e22cbf6b
title: Prepare Assessment Task Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_prepare_assessment_task_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_prepare_assessment_task_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0470dfb711037def0507787a5927c14c037ab42a6b196c6e87ad6015c3d0accc
products:
  - Consumer Goods
---
# Prepare Assessment Task Input

Input representation to prepare assessment tasks for a single assessment task definition.

## JSON Example

```
{
  "assessmentTaskDefinitionId": "a0Exx0000000001AAA",
  "currentDate": "2026-08-12"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assessmentTaskDefinitionId`|String|Specifies the ID of the assessment task definition record to process. A single definition can generate up to the synchronous DML limit, and submit one per request and chunk client-side. Maximum number of Assessment Task Definition Ids per call: 1.|Optional|68.0|
|`currentDate`|String|Specifies the reference date (yyyy-MM-dd) for manager-period and visit-window filtering. Defaults to today.|Optional|68.0|
