---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d55671247edabb6447f61bc3aaa248fed45928a6db423ff58845f4129081173
title: Get Exception Counts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_exception_counts.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_exception_counts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e16bc125cc76161c4b2c60746427f9e57367c3476e3a55c42a90387558694ec
products:
  - Consumer Goods
---
# Get Exception Counts

Returns survey exception counts (Distribution, Out-of-Stock, Facing, Price) for the given visit.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/visit/<visitId>/exception-counts` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitId`|String|The Visit record ID.|Required|68.0|

## Response Body for GET

[Exception Counts Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_exception_counts_output.md)
