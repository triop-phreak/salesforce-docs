---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a47da5c3a5bf818d534c973f04f09615ccab77da13cef74f25bc792eb63c0b7
title: ConnectApi.InsuranceContactsAndUsersCreationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-contacts-and-users-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-contacts-and-users-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d3ff717247e3b650744e20475f8da490c71c4375245d94757f396b4a8604913
products:
  - Insurance
---

# ConnectApi.InsuranceContactsAndUsersCreationRepresentation

Output representation of the contact and user creation process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contactsAndUsersDetails`|List\<[`ConnectApi.InsuranceMemberContactAndUserDetailsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-member-contact-and-user-details.md)>|Details of the contacts and users that are created.|65.0|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Errors that occurred during the operation.|65.0|
|`groupCensusId`|String|ID of the group census.|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|65.0|

