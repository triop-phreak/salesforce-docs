---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8af6d139acde8f051d6051df0db5cc370a7f4b186711d774fc0c6619262682a
title: ConnectApi.InsuranceMemberRatingDetailsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-rating-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-member-rating-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b120ff867dffe24596f73299c4bd1498da952f9dedecb92b3d530f6c817cf53
products:
  - Insurance
---

# ConnectApi.InsuranceMemberRatingDetailsRepresentation

Output representation of rating details for an individual member.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of error details.|65.0|
|`memberId`|String|ID of the member.|65.0|
|`plans`|List\<[`ConnectApi.InsurancePlanRatingRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-plan-rating.md)>|Rating details for the plan.|65.0|

