---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c006cde7afbb9bbe0e3d8d2ae2e4d9099d477c9a0be5fc42c9892359b86d19b
title: ConnectApi.MemberWithPlansRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-member-with-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-member-with-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46edc9782553d668833f411b8ef75b5631d3281d53e3e4b505899668ec6e4fa7
products:
  - Insurance
---

# ConnectApi.MemberWithPlansRepresentation

Output representation for an individual group census member and the insurance plans that are added or updated for that member.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|Errors that occurred while this member or the member's plans were created or updated.|68.0|
|`memberId`|String|ID of the `GroupCensusMember` record that's created or updated.|68.0|
|`memberPlans`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the `GroupCensusMemberPlan` records that are associated with the member.|68.0|

