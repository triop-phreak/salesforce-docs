---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a990025afdd369ed85401e96d6df5f4e7fc5301516e95fadccfc732763c6e75
title: Task Definition Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_task_definition_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_task_definition_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7b409425217bd8d87d4275cce4aa457d217a3a52623c6b459c5ed1752b7f959
products:
  - Consumer Goods
---
# Task Definition Output

Represents an assessment task definition with its indicators.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assessmentTaskDefinitionId`|String|Stores the ID of the AssessmentTaskDefinition record.|68.0|
|`name`|String|Stores the display name of the task group.|68.0|
|`description`|String|Provides an optional description.|68.0|
|`assessmentTaskName`|String|Stores the name of the underlying AssessmentTask record when it exists. The value is null when the assessment task is not yet created.|68.0|
|`assessmentTaskDescription`|String|Stores the description of the underlying AssessmentTask record when it exists. The value is null when the assessment task is not yet created.|68.0|
|`taskType`|String|Indicates the task type. One of: InventoryCheck, PlanogramCheck, PromotionCheck, ConductInStoreSurveys, PlaceOrder, InspectionChecklist, Other, SafetyCheck, VehicleCheck, AssetAudit, PictureAudit, AccountTask.|68.0|
|`isStandardTask`|Boolean|Specifies whether this is a standard broadcast task.|68.0|
|`promotionId`|String|Stores the ID of the linked promotion record. The value is null when this assessment task definition is not promotion-specific.|68.0|
|`promotionName`|String|Stores the human-readable promotion name. The value is null when no promotion is linked to this assessment task definition.|68.0|
|`displayOrder`|Integer|Indicates the display order for this task group within the screen. Always zero in the current implementation.|68.0|
|`assessmentTaskId`|String|Stores the ID of an existing AssessmentTask for this assessment task definition in the current visit. The value is null when not yet created (first POST /save-survey-answers will create it).|68.0|
|`status`|String|One of: NotStarted, InProgress, Completed, Skipped, Incomplete, Cancelled.|68.0|
|`sequenceNumber`|Integer|Indicates the sequence number for ordering tasks in the UI.|68.0|
|`indicatorDefinitions`|[Indicator Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_indicator_output.md)[]|Contains an ordered list of indicators sorted by display order.|68.0|
