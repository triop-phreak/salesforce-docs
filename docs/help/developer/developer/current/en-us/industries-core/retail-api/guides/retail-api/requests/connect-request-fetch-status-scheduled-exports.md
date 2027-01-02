---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e6132b2e044843c17636aab2a0e35650d7298ff6125ee7f046fc98b540d77a9
title: Get Measure Exports Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/requests/connect-request-fetch-status-scheduled-exports.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-request-fetch-status-scheduled-exports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 871bbad8cb98d69d9f5f20713df41568d99ff15dc2210e935c58b15bee1f723d
products:
  - Consumer Goods
---

# Get Measure Exports Input

Query paramters for Get Measure Exports API.

## Query Parameters

|Parameter|Type|Description|Required or Optional|Available Version|
|---------|----|-----------|--------------------|-----------------|
|`days`|String|Enter the number of days between 1 and 7 to retrieve the list of exports. The API request uses this input as a reference point to calculate start date and the day request is being sent as a reference point for end date.|Required|65.0|
|`state`|String|Enter the CSV export's state. For multiple states, provide the inputs in comma-separated values (CSV) format. The supported values are: <ul><li>Queued</li><li>InProgress</li><li>Aborted</li><li>Ready</li><li>Error</li></ul>|Required|65.0|

