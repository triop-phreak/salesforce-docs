---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfe9c5590de7e28dd8d412379489af9a3540efb74f95c7633f7c3dc913cd20aa
title: Care Plan Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-care-plan-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffc72885f35b143e087cb1f550b28e30699dff4a36963937940cfb3047776a26
products:
  - Public Sector
---

# Care Plan Input

Input representation of the care plan request.

## Root XML Tag

`<CarePlan>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`benefitAssignments`|[Benefit Assignment Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-assignment-input.md)[]|Details of the benefit assignment information of the care plan.|Optional|55.0|
|`carePlanTasks`|[Care Plan Tasks Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-tasks-input.md)|Task details of a care plan.|Optional|56.0|
|`carePlanTemplate​Id`|String|ID of the service plan template associated with the care plan.|Optional|55.0|
|`caseId`|String|Case associated with the care plan.|Required|55.0|
|`customFields`|[Custom Field Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-custom-field-input.md)[]|Custom fields details of a care plan.|Optional|56.0|
|`description`|String|Description of the care plan record.|Optional|55.0|
|`endDate`|String|Date until when the care plan is effective.|Optional|55.0|
|`goalAssignments`|[Goal Assignment Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-goal-assignment-input.md)[]|Represents the goal assignment information of the care plan.|Optional|55.0|
|`id`|String|ID of the care plan record.|Optional|55.0|
|`name`|String|Name of the care plan record.|Required|55.0|
|`participantId`|String|ID of the account associated with the care plan.|Optional|55.0|
|`problems`|[Problem Definition Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-problem-input.md)[]|Details of the problems associated with the care plan.|Required|57.0|
|`startDate`|String|Date from when the care plan is effective.|Optional|55.0|
|`status`|String|Status of the care plan.|Required|55.0|

