---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc706a4f3c6d9bd5bf488c92a3ad5f94a69a300b503e31156f687c46f79b2be3
title: ConnectApi.InsuranceMemberRatingInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-member-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-member-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a173114e84b03dc932ff182dfe2ac744b4577758487373283c17494681d42bdf
products:
  - Insurance
---

# ConnectApi.InsuranceMemberRatingInputRepresentation

Input representation for the individual member rating API.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date on which the member's rating is calculated.|Required|65.0|
|`members`|List\<[`InsuranceMemberRating​DetailsInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-member-rating-details.md)>|Details of the members and their plans to be rated.|Required|65.0|

