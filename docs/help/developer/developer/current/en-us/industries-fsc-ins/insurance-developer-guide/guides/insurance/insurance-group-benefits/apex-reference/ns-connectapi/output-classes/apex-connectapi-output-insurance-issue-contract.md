---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26999b481ddca593a3876887e2d277fe1e96fa28ad472ee4dec58bcee7805d58
title: ConnectApi.InsuranceIssueContractRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-issue-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-issue-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d5d8b3ef688d0d8f13d908e9677d5f64455caa258721b1e97713f40ca76b173
products:
  - Insurance
---

# ConnectApi.InsuranceIssueContractRepresentation

Output representation that's returned when a group benefits contract is issued synchronously from a quote.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contractId`|String|ID of the contract that's issued.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred while issuing the contract. Empty when the request succeeds.|68.0|
|`isSuccess`|Boolean|Indicates whether the contract is issued successfully (`true`) or not (`false`).|68.0|
|`message`|String|Status message for the contract issuance request.|68.0|

