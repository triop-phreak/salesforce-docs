---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0e492745b03ecb758ebdd0c7dac7b149fc63b76498680119e742a9967e73f9e
title: ConnectApi.InsuranceGetMembersPlans
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-get-members-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-get-members-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2b85b0216d9a42eeef08ba1b2a29ea251f9e1eeb7b202a02ccd007610aaef08
products:
  - Insurance
---

# ConnectApi.InsuranceGetMembersPlans

Output representation for a member's eligible plans.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`memberId`|String|ID of the primary group census member.|65.0|
|`membersPlansDetails`|[`ConnectApi.InsuranceMembersPlansDetailsListRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-members-plans-details-list.md)|List of the eligible plans for the primary member and any dependents.|65.0|

