---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 506dbc0e3220e051b28d40b791bca5c16c97d71b14f5323f54a876e2b1532e9a
title: ConnectApi.InsuranceContractRenewalRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-contract-renewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-contract-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3514024ad1da12283c04146d9f8a1681ecc0023220f3fde6da51c2a875c3be9b
products:
  - Insurance
---

# ConnectApi.InsuranceContractRenewalRepresentation

Output representation that's returned when a renewed-term contract is created from a quote.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contractId`|String|ID of the renewed contract that's created.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred while renewing the contract. Empty when the request succeeds.|68.0|
|`isSuccess`|Boolean|Indicates whether the renewed contract is created successfully (`true`) or not (`false`).|68.0|
|`message`|String|Status message for the contract renewal request.|68.0|

