---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17c73eb3178560887a81c185443e8bd84edac70b3fb930792c0da2219b6f80ad
title: ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-create-quote-from-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-create-quote-from-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e6cf311ff79d512907c0f97684453745e86be8368872f1b8b6250f1f7bb61e6
products:
  - Insurance
---

# ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation

Input representation for creating a quote from an existing insurance contract.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceQuoteItem`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-quote-item.md)>|List of additional field overrides to apply to the `Quote` and `QuoteLineItem` entities, keyed by entity and product path.|Optional|68.0|
|`censusRatingType`|String|Census rating type to set on the quote record, such as Member Based or Summary Based.|Optional|67.0|
|`configOptions`|[`ConnectApi.InsGBQuoteConfigOptions`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-g-b-quote-config-options.md)|Configuration options for create quote from contract.|Optional|67.0|
|`eventEffectiveFromDate`|String|Start date to set on the quote record.|Optional|67.0|
|`eventEffectiveToDate`|String|End date to set on the quote record.|Optional|67.0|
|`groupCensusId`|String|ID of the group census to associate with the quote record.|Optional|67.0|
|`insuranceQuoteType`|String|Insurance quote type to set on the quote record, such as Endorsement or Renewal.|Optional|67.0|
|`quoteName`|String|Name of the quote being created.|Optional|67.0|
|`ratingDate`|String|Rating date to set on the quote record.|Optional|67.0|
|`transactionType`|String|Transaction type to set on the quote record, such as GB Endorsement or GB Renewal.|Optional|67.0|

