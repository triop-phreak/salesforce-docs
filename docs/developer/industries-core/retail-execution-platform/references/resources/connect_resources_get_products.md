---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf146530bf79e7ac53d515db3c8a669bc6153a0a75789ddef7f414d49d04bc90
title: Get Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_get_products.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_get_products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b9e31c8a46686356f9bb5d16dfccf6ff17605e2a0cd89ca733aae55f401536e
products:
  - Consumer Goods
---
# Get Products

Returns the catalog of Product2 records eligible to be manually added to the given Visit's product survey.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/visit-execution/products?visitId=<string>&fields=<string>` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `GET` |

## Request Parameters for GET

See the request parameters below.

## Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitId`|String|The ID of the Visit record. Scopes the catalog via the Visit's IOU and Visit.PlannedVisitStartTime.|Required|68.0|
|`fields`|String|Specifies comma-separated, fully-qualified Product2 or ProductInternalOrgUnit fields to include per product, for example Product2.ProductCode,ProductInternalOrgUnit.LifecyclePhase. The first 5 tokens are honored in the order supplied. Any tokens beyond 5 are ignored. Product2.Name is always included as the product title and does not count against the 5.|Optional|68.0|

## Response Body for GET

[Get Products Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/responses/connect_responses_get_products_output.md)
