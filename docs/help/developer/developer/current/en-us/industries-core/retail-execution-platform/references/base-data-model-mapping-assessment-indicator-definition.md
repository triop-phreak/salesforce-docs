---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bb0153f8e971d65271c38debf19f6d53d0c4ee016691cb921a67babc0955135
title: Assessment Indicator Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-indicator-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-indicator-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44835b6c3c0a969d8cef79b0e059562eb10053aac6be89b2e1e3de65fb8f8048
products:
  - Consumer Goods
---
# Assessment Indicator Definition

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`DataType`|Stores the type of answer, such as text, picklist, number, date, or yes or no. Decides the input control and how the system stores the value.|Yes|
|`Description`|Stores the question text that appears to the sales representative.||
|`Name`|Stores the name of the question or indicator.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentContext`|Classifies the question, for example store-in-store surveys or in-store and point-of-sale questions. Decides which list the question appears in.|Yes|
|`AssessmentKpi`|Stores the Key Performance Indicator that the answer feeds, such as distribution. Also decides whether a picklist offers an empty choice.||
|`DataLength`|Stores the maximum length of the answer that the sales representative can enter.||
|`DecimalScale`|Stores the number of decimal places that numeric answers allow.||
|`InternalOrganizationUnitId`|Limits questions to the sales organization of the user.|Yes|
|`IsActive`|Indicates whether the question is active. The system offers only active questions.||
|`IsMediaCptrRqr`|Requires the sales representative to take a photo. The question shows a camera icon.||
|`MaximumDatePolicy`|Stores the latest date that date questions allow, for example today.||
|`MaximumValue`|Stores the highest number that numeric answers accept.||
|`MinimumDatePolicy`|Stores the earliest date that date questions allow.||
|`MinimumValue`|Stores the lowest number that numeric answers accept.||
|`ShouldUseStepper`|Shows plus and minus buttons for entering the number.||
|`StepSize`|Stores the amount by which the plus and minus buttons change the value.||
