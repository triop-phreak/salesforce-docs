---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c195033c4e904829c8861804025b81b14e8653216d71c340cb6c96d5b7765672
title: ConnectApi.InsuranceMemberRatingRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-member-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d91c3b265e815cbe729961095ef4d253e77afbf77943a20a9ee69c069257d5d8
products:
  - Insurance
---

# ConnectApi.InsuranceMemberRatingRepresentation

Output representation of the rating results for individual members.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Error details.|65.0|
|`id`|String|A unique identifier for this rating representation.|65.0|
|`pricingResults`|List\<[`ConnectApi.InsuranceMemberRatingDetailsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-member-rating-details.md)>|Details of pricing results from individual ratings.|65.0|

