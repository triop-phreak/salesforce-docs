---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b08bb639a1534eca84c8e7c70804472dc6d9b6dbe80cfe8b3b80e85e52636784
title: Generate Visits from Trip List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_generate_visits_from_trip_list_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_generate_visits_from_trip_list_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5afc170a3fb6dada2eb092e4a2656079f86dd50443fda3ba4a323fb52f708a32
products:
  - Consumer Goods
---
# Generate Visits from Trip List Input

Input representation to generate visits from a selected trip list template.

## JSON Example

```
{
  "tripListId": "a0Jxx0000000001AAA",
  "startDate": "2026-08-17"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`tripListId`|String|ID of the selected trip list.|Required|68.0|
|`startDate`|String|Start date for visit generation (ISO format, for example, 2026-03-14).|Required|68.0|
