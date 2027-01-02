---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 906e9121a6c5c464c5a3b818d67567f03709956102504f2722c6b39416dbb292
title: ConnectApi.InsuranceGetMemberPlansOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-get-member-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-get-member-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e35f2e617d2ac79a8b886ed587bc0c0ac7872a1720a68cd515ba5e72c2266384
products:
  - Insurance
---

# ConnectApi.InsuranceGetMemberPlansOutputRepresentation

Output representation of eligible plans for a single member.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)|Error details that are associated with the API request.|65.0|
|`memberId`|String|ID of the group census member (primary or dependent).|65.0|
|`plans`|Map\<String, [`ConnectApi.InsurancePlanListOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-plan-list.md)>|Map of eligible plans, where the key is the plan category, such as Medical and Dental, and the value is a list of plans in that category.|65.0|

