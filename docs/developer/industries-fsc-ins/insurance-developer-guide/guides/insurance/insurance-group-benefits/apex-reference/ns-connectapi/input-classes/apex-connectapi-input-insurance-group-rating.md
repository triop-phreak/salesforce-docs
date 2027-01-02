---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63799131a8e8444b68b409872178c9ab629a84ba8c9772a6d2db51f58f2e9a89
title: ConnectApi.InsuranceGroupRatingInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9924b9b4eb62be55ca62791e433b474dcdace52c24130cde82f6dee92270d0e
products:
  - Insurance
---

# ConnectApi.InsuranceGroupRatingInputRepresentation

Input representation for rating a group benefits quote.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`batchSize`|Integer|Number of records to process in each batch for the rating calculation.|Optional|65.0|
|`quoteLineItemIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of quote line item IDs to be included in the rating process.|Optional|65.0|
|`ratingDate`|String|Date to use for the rating calculation. If not specified, the API uses the effective date of the quote.|Optional|65.0|

