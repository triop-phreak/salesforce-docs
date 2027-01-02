---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55da8899db806290b1b195d074fc7ab51f3f9a52cdbf1108d52375ca9b993805
title: ConnectApi.InsuranceAddMemberPlansOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-add-member-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-add-member-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dde7637e3b7e7a5a15e51157e72fbfae1427dc811e5677c6e36c2b1cc98efa62
products:
  - Insurance
---

# ConnectApi.InsuranceAddMemberPlansOutputRepresentation

Output representation for adding plans to a member.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred while adding plans.|64.0|
|`isSuccess`|Boolean|Indicates whether the API executed successfully.|64.0|
|`memberId`|String|ID of the group census member.|64.0|
|`memberPlans`|List\<String>|List of IDs for the member plan records that are successfully added.|64.0|

