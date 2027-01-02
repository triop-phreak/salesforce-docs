---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6241fd940214aaf5e83792f11e0161224394f5e9ad17ec6763a18106df0a5095
title: Problem Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-problem-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-problem-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6c11711e0d2a0318f43adcfd8e070367b32467b891e365d31c2856df793643
products:
  - Public Sector
---

# Problem Definition Input

Input representation for the problem definition.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`associatedGoal​Assignments`|[Goal Assignment Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-goal-assignment-input.md)[]|Associated goal assignments for the problem.|Required|57.0|
|`category`|String|Category of the problem.|Required|57.0|
|`codeId`|String|Code ID of the problem.|Required|57.0|
|`description`|String|Description of the problem.|Required|57.0|
|`id`|String|ID of the problem.|Required|57.0|
|`priority`|String|Priority of the problem.|Required|57.0|
|`problemDefinitionId`|String|Problem definition ID of the problem.|Required|57.0|
|`problemTasks`|[Care Plan Tasks Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-care-plan-task-input.md)|Details of the care plan tasks for the problem.|Required|57.0|
|`sequenceNumber`|Integer|Sequence number of the problem.|Required|57.0|
|`title`|String|Title of the problem.|Required|57.0|
|`usageType`|String|Usage type of the problem.|Required|57.0|

