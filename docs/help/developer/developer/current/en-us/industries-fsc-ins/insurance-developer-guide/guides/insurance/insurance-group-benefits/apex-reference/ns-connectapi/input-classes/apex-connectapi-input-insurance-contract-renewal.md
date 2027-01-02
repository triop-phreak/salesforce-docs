---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a82a85e7176ebd1dcc2dad6045faca503c27e40892bd973287802ba309bac42d
title: ConnectApi.InsuranceContractRenewalInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-renewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1c7bff9faa45a91b3b999eb4ec3489f1fb7bedd683d92f742c9ce02af1bf6b0
products:
  - Insurance
---

# ConnectApi.InsuranceContractRenewalInputRepresentation

Input representation of the quote ID, renewal date, optional contract end date and term, and additional fields used to create a renewed-term contract from a quote.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceContractItem`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-item.md)>|Additional fields for `Contract`, `InsuranceContract`, and `ContractGroupPlan` customization. Each item specifies an `entity`, optional `productPath`, and `fields` map.|Optional|68.0|
|`contractEndDate`|String|End date of the renewed contract term in ISO 8601 `yyyy-MM-dd` format.|Optional|68.0|
|`contractTerm`|Integer|Duration of the renewed contract in months. The default value is 12.|Optional|68.0|
|`quoteId`|String|ID of the quote from which to create the renewed contract.|Required|68.0|
|`renewalDate`|String|Date that the renewed contract term takes effect, in ISO 8601 `yyyy-MM-dd` format.|Required|68.0|

