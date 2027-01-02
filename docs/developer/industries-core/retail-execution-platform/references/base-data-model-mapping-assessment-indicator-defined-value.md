---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 597df68d7e86afdcad7b0b2aebb4e1e3dae27768b8dc049645ef7e97fabf515b
title: Assessment Indicator Defined Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-indicator-defined-value.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-indicator-defined-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7b60bec3859952d142c80afd8dd35f8db046183a0f27c816727634b20239fc6
products:
  - Consumer Goods
---
# Assessment Indicator Defined Value

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentIndicatorDefinitionId`|Ties each option to its question or indicator, so that the options appear as the answer list of that question.|Yes|
|`SequenceNumber`|Stores the order in which the options are listed.|Yes|
|`Value`|Stores the code of the option. Resolves stored answers to their value in surveys, questions, and scoring, and recognizes the out-of-stock answer.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`Description`|Stores the text of the option that appears in the answer dropdown.|Yes|
|`ImageName`|Stores the icon that appears next to the option.||
|`IsDefault`|Marks the option that is preselected.||
