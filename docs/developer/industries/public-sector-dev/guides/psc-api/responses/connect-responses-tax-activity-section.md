---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4da776fb232ee15fbb43ee3194c22ea5f8682a1b3187a6cdd5645883209b3335
title: Tax Activity Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-activity-section.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6c32f496413f8686c0279871cbf0f137bcb052ce29362cc436f8f5d2098a2b4
products:
  - Public Sector
---

# Tax Activity Section

A collection returned by the tax activity resource, including view and sub-view arrays.

Every activity collection uses this object. Top-level views are filings, payments, refunds, assessments, and documents. Nested sub-views are participants, lineItems, and address on a filing, lineItems on an assessment, and items on a document. A failed section keeps the overall response at HTTP 200.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`data`|Array|Rows for this collection. An empty array when the collection has no rows or the section query failed.|Big, 68.0|68.0|
|`errorRepresentation`|Object|Present when the section query failed. Contains errorCode and message. errorCode is UPSTREAM_UNAVAILABLE when a required data service is temporarily unavailable, DATA_MAPPING_INCOMPLETE when tax information isn't set up yet, or UNKNOWN_ERROR for an unexpected section failure. The message is generic.|Big, 68.0|68.0|

