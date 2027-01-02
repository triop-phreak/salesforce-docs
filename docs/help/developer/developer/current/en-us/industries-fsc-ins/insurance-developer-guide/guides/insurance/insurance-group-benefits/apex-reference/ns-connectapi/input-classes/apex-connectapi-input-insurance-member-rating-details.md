---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd0627ecbe5e8882450c6800e40d5ae5f4b43c16b82ba552afebc5ed477bd4d6
title: ConnectApi.InsuranceMemberRatingDetailsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-member-rating-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-member-rating-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83fcbd61fbafbda50f439b8be704d6f286e8edf484f1f757ee2e400f858fa41
products:
  - Insurance
---

# ConnectApi.InsuranceMemberRatingDetailsInputRepresentation

Input representation for the details of an individual member to be rated.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the member.|Required|65.0|
|`plans`|List\<[`InsuranceMemberRating​PlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-member-rating-plans.md)>|Plan details for rating.|Required|65.0|

