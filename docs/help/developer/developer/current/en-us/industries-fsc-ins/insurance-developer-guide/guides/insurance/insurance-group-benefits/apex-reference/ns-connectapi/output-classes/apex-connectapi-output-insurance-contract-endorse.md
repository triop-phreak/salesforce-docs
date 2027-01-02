---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86b90eeec170b721112833f4f5bca656a38a62de0eeb751f5d57373cf6c0f0ca
title: ConnectApi.InsuranceContractEndorseRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-contract-endorse.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-contract-endorse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f6ceab12dc9324b7dd63b0fb59410ae3bbc1a830bd17baaed4fc76fa6dedaa0
products:
  - Insurance
---

# ConnectApi.InsuranceContractEndorseRepresentation

Output representation that's returned when an endorsed contract version is created from a quote.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contractId`|String|ID of the endorsed contract that's created.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred while endorsing the contract. Empty when the request succeeds.|68.0|
|`isSuccess`|Boolean|Indicates whether the endorsed contract is created successfully (`true`) or not (`false`).|68.0|
|`message`|String|Status message for the contract endorsement request.|68.0|

