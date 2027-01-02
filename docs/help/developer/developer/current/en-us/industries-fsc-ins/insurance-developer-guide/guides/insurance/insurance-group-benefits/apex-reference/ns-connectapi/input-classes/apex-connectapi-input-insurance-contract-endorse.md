---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58f6d0cdc95be57312a4527e4305e796f6d3453c70fd50bea118064ded94e7ca
title: ConnectApi.InsuranceContractEndorseInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-endorse.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-endorse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4f93c786cec7320923f79e90f870a33c53788ad70e9a9afd4795e6ce365e296
products:
  - Insurance
---

# ConnectApi.InsuranceContractEndorseInputRepresentation

Input representation of the quote ID, endorsement effective date, optional date-copy behavior, and additional fields used to create an endorsed contract version from a quote.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceContractItem`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-item.md)>|Additional fields for `Contract`, `InsuranceContract`, and `ContractGroupPlan` customization. Each item specifies an `entity`, optional `productPath`, and `fields` map.|Optional|68.0|
|`effectiveDate`|String|Effective date of the endorsement, which is the start date of the endorsed contract, in ISO 8601 `yyyy-MM-dd` format.|Required|68.0|
|`quoteId`|String|ID of the quote from which to create the endorsed contract.|Required|68.0|
|`updateExistingContractDates`|Boolean|Controls whether the endorsed contract's end date is copied from the source contract. When `true` or omitted, the source contract end date is copied. When `false`, the end date isn't populated from the source contract.|Optional|68.0|

