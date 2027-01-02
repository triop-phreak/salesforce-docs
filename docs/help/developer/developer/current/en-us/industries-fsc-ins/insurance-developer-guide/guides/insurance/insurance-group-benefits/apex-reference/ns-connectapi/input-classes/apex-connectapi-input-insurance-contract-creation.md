---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00d6016f16adb83dffedf6efe472c0b0113d247e1ed1b9224cdce5a71f12c6ac
title: ConnectApi.InsuranceContractCreationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f62d1c64f91bb4cd92c30bad37e19ba5200680b2f9c9fc4e1688abe9eb251a8f
products:
  - Insurance
---

# ConnectApi.InsuranceContractCreationInputRepresentation

Input representation for creating contract.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|List\<[`ConnectApi.ContractItem`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-contract-ite.md)>|List of additional fields to add to contract items.|Optional|65.0|
|`contractEndDate`|String|End date of the contract.|Required|65.0|
|`contractStartDate`|String|Start date of the contract.|Required|65.0|
|`contractTerm`|Integer|Contract terms in months.|Optional|65.0|
|`enrollmentEndDate`|String|End date for plan enrollment.|Optional|65.0|
|`enrollmentStartDate`|String|Start date for plan enrollment.|Optional|65.0|
|`quoteId`|String|ID of the quote to create the contract from.|Required|65.0|

