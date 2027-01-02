---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57098338c5f1466955f79f8199b6bb7cab046b90646116dd27450c1f04aa8caa
title: Insurance Member Rating Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-member-rating-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-member-rating-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f68734baf81c38399411eedecf786c81d6453684e2f69aa15f53bad97b98bd6
products:
  - Insurance
---

# Insurance Member Rating Details Input

Input representation for an individual member to be rated.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the member.|Required|65.0|
|`plans`|[Insurance Member Rating Plans Input[]](connect-requests-insurance-member-rating-plans-input.md)|Plan details for individual rating.|Required|65.0|

