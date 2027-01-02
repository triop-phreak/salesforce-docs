---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a39e77c46e69ea031290546438c7d55b51d5ed9e342dd7635f1ab8e11ea9870
title: Indicator Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_indicator_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_indicator_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d079ae3f84a751bc005531e8567deff9cc8738272d63a0d89854b0c4a857ee38
products:
  - Consumer Goods
---
# Indicator Output

Represents an indicator with its existing or preset value.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assessmentTaskIndDefinitionId`|String|Stores the ID of the AssessmentTaskIndDefinition junction record that links the assessment task definition to the assessment indicator definition.|68.0|
|`assessmentIndDefinitionId`|String|Stores the ID of the AssessmentIndicatorDefinition record.|68.0|
|`name`|String|Stores the internal name of the indicator.|68.0|
|`description`|String|Stores the question label shown to the user in the UI.|68.0|
|`dataType`|String|One of: Number, Boolean, DateTime, String, Decimal, SingleSelect.|68.0|
|`assessmentContext`|String|One of: Store, InStore, StoreInStore.|68.0|
|`assessmentKpi`|String|Indicates the assessment KPI API value, for example Facing or PriceSurvey. This value drives wireTargetValuePreset for PS Facing or Price indicators. The value is null for most indicators.|68.0|
|`assessmentAssociationType`|String| |68.0|
|`groupLabel`|String| |68.0|
|`displayOrder`|Integer|Controls the rendering order in the UI.|68.0|
|`isMandatory`|Boolean|Specifies whether this indicator must be answered before saving.|68.0|
|`presetType`|String|Indicates the effective preset type after AssessmentTaskIndDefinition overrides AssessmentIndicatorDefinition resolution. One of: TargetValue, LastValue, null.|68.0|
|`shouldSavePresetValue`|Boolean|Indicates the effective ShouldSavePresetValue after AssessmentTaskIndDefinition overrides AssessmentIndicatorDefinition resolution. When true, a preset value is persisted as a RetailVisitKpi even without user interaction.|68.0|
|`responseType`|String|Indicates the RetailVisitKpi.ResponseType. One of: Manual, Preset. The value is null when no RVK exists yet.|68.0|
|`retailVisitKpiId`|String|Stores the ID of the existing RetailVisitKpi record for this indicator and product in the current visit. The value is null when not yet saved.|68.0|
|`assessmentIndValueId`|String|Stores the AssessmentIndValue.Id where the AIV.SourceObject matches the RVK.Id. Applies to SingleSelect indicators only. The value is null for non-picklist types or when no answer is saved yet. The client sends this value back on save to avoid re-querying.|68.0|
|`value`|String|Stores the current answer serialized as a string. For SingleSelect, this is the AIDV id (not display text). When presetType is LastValue with no RVK, this value is the same as lastValue. When presetType is TargetValue with no RVK, this value comes from target configuration. The value is null when no answer and no applicable preset exist.|68.0|
|`targetValue`|String|Stores the target value serialized as a string. This value comes from RetailVisitKpi.Target\*Value. The value is null when no RVK exists or for SingleSelect type.|68.0|
|`lastValue`|String|Stores the last visit answer serialized as a string. This value is computed at GET time from the most recent Completed visit's RetailVisitKpi.Actual\*Value for the same Account, VisitSpec, AssessmentIndicatorDefinition, and Product. For SingleSelect, this is the AIDV id (not display text). The value is null when no prior visit or no prior answer exists. This field is never persisted and is held in Lightning Web Component memory only.|68.0|
|`minimumValue`|String|Defines the minimum allowed value for Number indicators.|68.0|
|`maximumValue`|String|Defines the maximum allowed value for Number indicators.|68.0|
|`decimalScale`|Integer|Defines the decimal places for Decimal indicators.|68.0|
|`dataLength`|Integer|Defines the maximum character length for String indicators.|68.0|
|`defaultValue`|String|Stores the default value as a string. The client converts this value per dataType.|68.0|
|`isMediaCaptureRequired`|Boolean|Specifies whether the mobile app should prompt the user to capture media (photo or video) for this indicator. Gated by advncdRetailExecutionPilot permission.|68.0|
|`shouldSaveAnswer`|Boolean|Specifies whether the answer should be saved. Always false from the server. The Lightning Web Component sets this to true when the user changes an answer. Sent back to POST /save-survey-answers to signal intent.|68.0|
|`picklistValues`|[Picklist Value Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_picklist_value_output.md)[]|Provides options for SingleSelect indicators. Populated from AssessmentIndDefinedValue records. Empty for other dataTypes.|68.0|
|`conditionIndicatorDefinitionId`|String|Stores the AssessmentIndicatorDefinition.Id of the indicator whose answer controls visibility of this indicator. The value is null when this indicator is always visible.|68.0|
|`conditionComparator`|String|Defines the operator used to compare the condition indicator's answer against conditionAnswer. One of: EqualTo, NotEqualTo, GreaterThan, LessThan, GreaterThanOrEqualTo, LessThanOrEqualTo. The value is null when no condition exists.|68.0|
|`conditionAnswer`|String|Stores the threshold value or values that trigger visibility of this indicator. Values are always serialized as strings regardless of dataType. The UI resolves the actual type by reading the dataType of the indicator identified by conditionIndicatorDefinitionId. For SingleSelect, these are AIDV id values queried from AssessmentIndValue where the SourceObject matches the AssessmentTaskIndDefinition.Id. For Boolean, valid values are true or false.|68.0|
