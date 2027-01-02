---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbef27f6b857dd2a6a99befe5f86c6e192bb7d0917d040f93c1447fd7809c242
title: ConnectApi.InsuranceIssueContractInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-issue-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-issue-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b87e5526c0674428b8e16ec546c84355f2ea119b2c3b74dacda4184b989e051
products:
  - Insurance
---

# ConnectApi.InsuranceIssueContractInputRepresentation

Input representation of the quote ID, optional contract dates and term, transaction detail level, and additional fields used to issue a group benefits contract from a quote.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceContractItem`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-item.md)>|Additional fields for `Contract`, `InsuranceContract`, and `ContractGroupPlan` customization. Each item specifies an `entity`, optional `productPath`, and `fields` map.|Optional|68.0|
|`contractEndDate`|String|End date of the contract in ISO 8601 `yyyy-MM-dd` format. If specified, this value overrides the contract end date that's derived from the quote.|Optional|68.0|
|`contractStartDate`|String|Start date of the contract in ISO 8601 `yyyy-MM-dd` format. If specified, this value overrides the contract start date that's derived from the quote.|Optional|68.0|
|`contractTerm`|Integer|Duration of the contract in months. If specified, this value overrides the contract term derived from the quote.|Optional|68.0|
|`quoteId`|String|ID of the quote from which to create the contract.|Required|68.0|
|`transactionDetailLevel`|String|Level of transaction detail to include when issuing the contract. Valid values are `PLAN_LEVEL`, `COVERAGE_LEVEL`, and `CHARGE_LEVEL`. The default value is `PLAN_LEVEL`.|Optional|68.0|

