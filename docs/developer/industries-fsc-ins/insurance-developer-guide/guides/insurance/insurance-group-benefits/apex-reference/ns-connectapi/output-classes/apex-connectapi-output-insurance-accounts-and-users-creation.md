---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf597bf1a4b72de01f66e1fdf934aefd8813228b0066f3d0c6353a47d1973fe6
title: ConnectApi.InsuranceAccountsAndUsersCreationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-accounts-and-users-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-accounts-and-users-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba6ca47228b0b64cd5dc22cd9a4a86ede39d059200378b6ec51d06d81bd81186
products:
  - Insurance
---

# ConnectApi.InsuranceAccountsAndUsersCreationRepresentation

Output representation for the person account and user creation process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountsAndUsersDetails`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceMemberAccountAndUserDetailsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-member-account-and-user-details.md)>|Details of the objects that contain the IDs of the person accounts and users that are created and mapped to their source group census members.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Details of errors that occurred during the operation. Each error includes details about why a specific group census member failed to process.|65.0|
|`groupCensusId`|String|ID of the group census that's processed.|65.0|
|`isSuccess`|Boolean|Indicates whether the overall operation was successful (`true`) or not (`false`). If any member fails to process, this value is `false`.|65.0|

