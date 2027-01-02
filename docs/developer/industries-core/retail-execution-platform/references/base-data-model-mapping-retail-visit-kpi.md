---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00e52394c624991c4fae37ee8b8a282e240cb49943db81ae155b2677d986423f
title: Retail Visit KPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-retail-visit-kpi.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-retail-visit-kpi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7490ff995b4f533bbec56cc5e94985c5937da984714f0a0dc5d4cbf1635f28e1
products:
  - Consumer Goods
---
# Retail Visit KPI

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`ActualBooleanValue`|Stores the yes or no answer of the sales representative to a question. It is blank until answered. The system can prefill it from the previous visit and the sales representative can clear it.||
|`ActualDateTimeValue`|Stores the date and time answer of the sales representative to a question or survey item.||
|`ActualDecimalValue`|Stores the decimal number answer of the sales representative to a question or survey item. The system can prefill it from the previous visit.||
|`ActualIntegerValue`|Stores the whole number answer of the sales representative to a question or survey item.||
|`ActualStringValue`|Stores the text or picklist answer of the sales representative to a question or survey item.||
|`AssessmentIndDefinitionId`|Identifies the question or indicator that the answer belongs to. Shows answers per question, in out-of-stock lists, in product tasks, and in previous asset surveys.|Yes|
|`AssessmentTaskId`|References the task, which is the job list for the visit, that the answer belongs to. Groups answers per job list and links attachments to them.|Yes|
|`CustomContextId`|References the asset that an audit answer refers to. Appears in the asset overview and finds the previous survey of the same asset.||
|`ProductId`|References the product that the answer relates to. Supports product-specific questions, surveys, tasks, and the out-of-stock list.||
|`TargetBooleanValue`|Stores the expected yes or no value for a survey item.||
|`TargetDateTimeValue`|Stores the expected date and time value for a survey item.||
|`TargetDecimalValue`|Stores the expected decimal value for a survey item.||
|`TargetIntegerValue`|Stores the expected whole number value for a survey item.||
|`TargetStringValue`|Stores the expected text value for a survey item.||
|`VisitId`|References the visit in which the answer is recorded. Shows the answers, out-of-stock results, and attachments of a visit.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`ResponseType`|Stores whether the sales representative or the system adds the answer or product. Shows manually added products and decides whether a task counts as done.||
|`TrackingNumber`|Stores the serial or tag number of the audited asset. Appears in the asset overview and the previous survey.||
