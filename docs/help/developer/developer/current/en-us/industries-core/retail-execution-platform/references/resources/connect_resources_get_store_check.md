---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18dac08afb043370a57ebd8236cf81c24703bb8c9c9220c1283ed48942b25bfe
title: Get Store Check
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_store_check.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_store_check.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea3a4a0575d877b6e781730d7dce6433a8e566ff853ca2f96d295362fe06e4c3
products:
  - Consumer Goods
---
# Get Store Check

Retrieves all AssessmentTaskDefinitions (AssessmentContext IN Store or InStore) for the specified visit, along with their indicators, preset values from existing RetailVisitKpi records or last-visit data, and picklist options.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/visit-execution/store-check?visitId=<string>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitId`|String|Specifies the ID of the visit record.|Required|68.0|

## Response Body for GET

[Store Check Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_store_check_output.md)
