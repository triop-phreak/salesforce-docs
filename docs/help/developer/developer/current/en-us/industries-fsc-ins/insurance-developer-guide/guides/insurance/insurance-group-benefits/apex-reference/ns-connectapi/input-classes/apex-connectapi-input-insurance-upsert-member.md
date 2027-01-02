---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f5272a0b004f8410730fb6a81260df3a749272c8068a344803f2e80fa88fc90
title: ConnectApi.InsuranceUpsertMemberRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-upsert-member.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-upsert-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50a54cd59dc47160bb1b5e19edc445db32d6e9df2232c70049947356f5d9e9a0
products:
  - Insurance
---

# ConnectApi.InsuranceUpsertMemberRep

Input representation of a group census member and the additional field values to apply during an upsert operation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceApexStringRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-apex-string-representatio.md)>|Key-value pairs that specify the additional field values to apply to the specified member.|Optional|68.0|
|`memberId`|String|Unique identifier of the member. This value associates the additional field values with the corresponding member.|Optional|68.0|

