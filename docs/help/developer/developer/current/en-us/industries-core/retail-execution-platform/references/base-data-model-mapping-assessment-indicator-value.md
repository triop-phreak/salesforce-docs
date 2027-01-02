---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45937fd71f8cd6c584eabc1e5f263e00a614ee7bd208916b3eb121d5a22eb42a
title: Assessment Indicator Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-indicator-value.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-indicator-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d761120970e9da82fc31275c36f66862f43a0eb926c999a0529af9fd451296b6
products:
  - Consumer Goods
---
# Assessment Indicator Value

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentIndDefinedValueId`|Links the answer to the predefined picklist option that the sales representative selects.|Yes|
|`SourceObjectId`|Links the answer to the visit result that it belongs to, so that the system finds or clears the answers of a visit.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentValueCategory`|Describes the kind of value that the record stores, for example an expected, scored, or conditional answer.||
