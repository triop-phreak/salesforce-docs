---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5550df63b1376be1740db5be7ebcb1789b60acdfa8f5d1127d4912dda683b72
title: ConnectApi.InsuranceCreateQuoteFromContractOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-create-quote-from-contract-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-create-quote-from-contract-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92e96929d75a853a4d8fd91e82393eb29185082a7d1a33c48e394bbcc775e77c
products:
  - Insurance
---

# ConnectApi.InsuranceCreateQuoteFromContractOutputRepresentation

Output representation returned when creating a quote from an existing insurance contract.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred during quote creation.|67.0|
|`isSuccess`|Boolean|Indicates whether the quote was created successfully (`true`) or not (`false`).|67.0|
|`message`|String|Status message for the quote creation request.|67.0|
|`quoteId`|String|ID of the quote that was created.|67.0|

