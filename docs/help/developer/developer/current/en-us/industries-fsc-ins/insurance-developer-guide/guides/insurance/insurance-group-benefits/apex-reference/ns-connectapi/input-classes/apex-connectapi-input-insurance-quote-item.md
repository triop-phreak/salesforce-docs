---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a62520dc64f32a0d2df5a5f06ae9fadb7aea861e8238577c33d955af50a7073a
title: ConnectApi.InsuranceQuoteItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-quote-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-quote-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188bd43832b602142a4fdaa82230cfeb46c8ff6d2de4fdbf61ee1e97043429d7
products:
  - Insurance
---

# ConnectApi.InsuranceQuoteItem

Input representation for an insurance quote item that identifies an entity, product path, and additional field overrides.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entity`|String|Entity name to apply the field overrides to, such as `Quote` or `QuoteLineItem`.|Optional|68.0|
|`fields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceApexStringRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-apex-string-representatio.md)>|Additional fields and their values to apply to the entity.|Optional|68.0|
|`productPath`|String|Product path used for hierarchical product identification, such as Health/Dental or Life/Term.|Optional|68.0|

