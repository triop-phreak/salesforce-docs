---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77ad1137bc9953be48e02f836f830914db0ed657fd8efb6c242b1906496da32c
title: ConnectApi.MemberPlanReferenceMappingInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-member-plan-reference-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-member-plan-reference-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f8e7e8bf1a147c911ce14e0ff2318a326f87c4d33f5e7f78e6a287d7ea29e6f
products:
  - Insurance
---

# ConnectApi.MemberPlanReferenceMappingInputRepresentation

Input representation of the reference mapping applied to group census member plan records, such as mapping a quote line item to a contract group plan or the reverse.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the contract. The method maps each member plan's quote line item reference to the matching contract group plan in this contract.|Optional|68.0|
|`quoteId`|String|ID of the quote. The method maps each member plan's contract group plan reference to the matching quote line item in this quote.|Optional|68.0|

