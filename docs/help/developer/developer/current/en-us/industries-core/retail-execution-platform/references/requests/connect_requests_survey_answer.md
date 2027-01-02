---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5922e5aed2b4c2f1fb017ed37efe3a4284113d742bd96bfb314c1d7b7d635a0
title: Survey Answer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_survey_answer.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_survey_answer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aac482552bc3909ac79ce803abfcf07d330d8e0251086190d730897ff4b9c18
products:
  - Consumer Goods
---
# Survey Answer

Represents one indicator answer to save.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assessmentTaskId`|String|Stores the ID of an existing AssessmentTask for this assessment task definition. The value is null on first save. The backend will insert a new AssessmentTask and return its ID.|Optional|68.0|
|`retailVisitKpiId`|String|Stores the ID of an existing RetailVisitKpi to update. The value is null on first save. The backend will insert a new RetailVisitKpi. On subsequent saves, the client passes back the ID received from the GET response so the backend performs an update instead of an insert.|Optional|68.0|
|`taskDefinitionId`|String|Stores the AssessmentTaskDefinition.Id.|Required|68.0|
|`taskIndicatorDefinitionId`|String|Stores the AssessmentTaskIndDefinition.Id. Used by the backend to look up ShouldSavePresetValue for this junction.|Required|68.0|
|`indicatorDefinitionId`|String|Stores the AssessmentIndicatorDefinition.Id. Stored on RetailVisitKpi.AssessmentIndDefinition.|Required|68.0|
|`value`|String|Stores the indicator answer serialized as a string regardless of DataType. The backend maps it to the correct Actual\*Value field based on AssessmentIndicatorDefinition.DataType. The value is null when the user cleared the answer.|Optional|68.0|
|`targetValue`|String|Stores the target value from the GET response. Stored to RetailVisitKpi.Target\*Value. The value is null when no target was applicable.|Optional|68.0|
|`lastValue`|String|Stores the last visit value from the GET response. Informational only. NOT persisted. The backend ignores this field.|Optional|68.0|
|`status`|String|Indicates the desired AssessmentTask.Status. One of: NotStarted, InProgress, Completed, Skipped, Incomplete, Cancelled.|Optional|68.0|
|`shouldSavePresetValue`|Boolean|Specifies whether to save the preset value. This value is echoed back from the GET response IndicatorOutput.shouldSavePresetValue. When this is true and shouldSaveAnswer is false and value is non-null, the backend writes a Preset ResponseType RetailVisitKpi. When this is false or null and shouldSaveAnswer is false, the answer is skipped.|Optional|68.0|
|`shouldSaveAnswer`|Boolean|Specifies whether to save the answer. The value is true when the user explicitly changed this indicator's value. The value is false when the value is an unchanged preset. This field is used together with shouldSavePresetValue to determine whether a database write occurs.|Optional|68.0|
