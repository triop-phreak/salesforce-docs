---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1adb096a309e5ebca92eda777493acb779ae2707cd48bc32f321a534f749215d
title: Product Survey Metadata Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_product_survey_metadata_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_survey_metadata_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 587bdd313ed8c89ab72bb9c5890048f9c08d2303d5baa775ae63dc2436a4b852
products:
  - Consumer Goods
---
# Product Survey Metadata Output

Represents summary counts for the product survey.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`totalTaskDefinitions`|Integer|Indicates the number of distinct task definitions across all products.|68.0|
|`totalIndicatorDefinitions`|Integer|Indicates the total number of indicators across all products and task definitions.|68.0|
|`answeredIndicatorDefinitions`|Integer|Indicates the number of indicators with a non-null RetailVisitKpi for this visit.|68.0|
|`totalProducts`|Integer|Indicates the total products returned. All products are in one response. The Lightning Web Component handles display pagination client-side.|68.0|
