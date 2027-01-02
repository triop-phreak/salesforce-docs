---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4372bf60cae43442415bf07d75a9863ba961cac4297de96290f3ffe919820e91
title: ConnectApi.InsuranceMemberAccountAndUserDetailsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-account-and-user-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-member-account-and-user-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3769b5e8edaba4f98b1f359c058b0a0a8d39acdd84d35db9e38d559c20466f08
products:
  - Insurance
---

# ConnectApi.InsuranceMemberAccountAndUserDetailsRepresentation

Output representation that maps a source group census member to the IDs of the newly created person account and portal user.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`groupCensusId`|String|ID of the group census.|65.0|
|`groupCensusMemberId`|String|ID of the source group census member.|65.0|
|`personAccountId`|String|ID of the person account that's created.|65.0|
|`userId`|String|ID of the portal user that's created. This property is null if portal user creation isn't requested.|65.0|

