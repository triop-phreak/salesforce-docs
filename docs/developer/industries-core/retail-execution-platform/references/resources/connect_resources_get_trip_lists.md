---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4a288b4a7cbc8b1c8df032e0a82d80e05d533b1f8624d25c3f9d32f79eab15e
title: Get Trip Lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_trip_lists.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_trip_lists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d50b60aa4faeade01e1d3c63a36d069fad4b8c61c02fb5f28cef1f567e658952
products:
  - Consumer Goods
---
# Get Trip Lists

Gets available trip lists for retail visit planning.

| Property | Value |
| --- | --- |
| Resource | `/connect/retail-visits/trip-lists?internalOrgUnitId=<string>&frequency=<string>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`responsibleUserId`|String|Filter by responsible user ID.|Optional|68.0|
|`frequency`|String|Filter by frequency (Weekly or Daily).|Optional|68.0|
|`internalOrgUnitId`|String|Filter by InternalOrganizationUnit ID.|Required|68.0|
|`validFrom`|String|Filter by ValidFrom date. Format YYYY-MM-DD.|Optional|68.0|
|`validThru`|String|Filter by ValidTo date. Format YYYY-MM-DD.|Optional|68.0|

## Response Body for GET

[Trip List Collection](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_trip_list_collection_output.md)
