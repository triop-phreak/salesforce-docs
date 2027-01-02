---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63cbcc9fc03c186ebee43aa581fd773491c3946c079024b45582a4b07c618249
title: ConnectApi.MembersWithPlansRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-members-with-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-members-with-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7f57ce0c739742658c529c959eed7d0d439049b51c86ade03ab1dca08e37701
products:
  - Insurance
---

# ConnectApi.MembersWithPlansRepresentation

Output representation that's returned when you add or update a family of group census members and their insurance plans.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|Top-level errors that occurred during processing. This property doesn't contain member-specific error details, and it's empty when `isSuccess` is `true`. For member-specific errors, see the `errors` property of each item in `members`.|68.0|
|`isSuccess`|Boolean|Indicates whether the operation completed successfully (`true`) or not (`false`).|68.0|
|`members`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.MemberWithPlansRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-member-with-plans.md)>|Result for each member in the request, including the IDs of the member and the member's plans, and any member-specific errors.|68.0|

