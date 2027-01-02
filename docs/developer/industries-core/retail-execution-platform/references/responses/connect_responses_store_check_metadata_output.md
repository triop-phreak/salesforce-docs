---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe73f5a504885538b81b974816d72435188a235de93921ec51f9f25878d23c60
title: Store Check Metadata Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_store_check_metadata_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_store_check_metadata_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4b0da89eaad13a7f714c1c9100285e806b256628e00102c824e438d4d8325f5
products:
  - Consumer Goods
---
# Store Check Metadata Output

Represents summary counts for the store check.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`totalTaskDefinitions`|Integer|Indicates the number of eligible assessment task definitions returned.|68.0|
|`totalIndicatorDefinitions`|Integer|Indicates the total count of assessment task indicator definitions across all assessment task definitions.|68.0|
|`answeredIndicatorDefinitions`|Integer|Indicates the number of indicators with a non-null RetailVisitKpi for this visit.|68.0|
|`mandatoryIndicatorDefinitions`|Integer|Indicates the number of indicators where the mandatory flag is set to true.|68.0|
