---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3a62e663457bd55cdd8812bffb4667bfc65f743e39e60d6b385d22e215c4a2c
title: ConnectApi.MemberDetailsOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/output-classes/apex-connectapi-output-member-profile-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-member-profile-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e2ffad074811af9b6f0f14a92873dbaca7dd92cf840f43d03815052e366f100
products:
  - Loyalty Management
---

# ConnectApi.MemberDetailsOutput

Output representation of the details of a loyalty program member.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`additionalLoyalty​ProgramMemberFields`|Map\<String, Object>|The details of the custom fields added in the loyalty program member object.|55.0|
|`associatedAccount`|[`ConnectApi.MemberAccountOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-loyalty-account-output.md)|The details of the account record associated with the loyalty program member.|55.0|
|`associatedContact`|[`ConnectApi.MemberContactOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-loyalty-contact-output.md)|The details of the contact record associated with the loyalty program member.|55.0|
|`canReceivePartner​Promotions`|Boolean|Indicates whether the loyalty program member can receive partner promotions (`true`) or not (`false`).|55.0|
|`canReceivePromotions`|Boolean|Indicates whether the loyalty program member can receive promotions `true`) or not (`false`).|55.0|
|`enrollmentChannel`|String|The channel used by the member to enroll in the loyalty program.|55.0|
|`enrollmentDate`|Datetime|The date on which the member enrolled in the loyalty program.|55.0|
|`groupCreated​ByMember`|String|The membership number of the loyalty program member who created the group.|55.0|
|`groupName`|String|The name of the group to which the member belongs.|55.0|
|`lastActivityDate`|Datetime|The date on which the member performed their last activity.|55.0|
|`loyaltyProgram​MemberId`|String|The ID of the loyalty program member.|55.0|
|`loyaltyProgramName`|String|The name of the loyalty program.|55.0|
|`memberCurrencies`|List\<[`ConnectApi.MemberCurrencyOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-member-currency-output.md)>|The currencies associated with the loyalty program member.|55.0|
|`memberStatus`|String|The status of the loyalty program member.|55.0|
|`memberTiers`|List\<[`ConnectApi.MemberTierOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-member-tier-output.md)>|The tiers associated with the loyalty program member.|55.0|
|`memberType`|String|The type of loyalty program member.|55.0|
|`membership​EndDate`|Datetime|The date on which the membership ends.|55.0|
|`membershipLast​RenewalDate`|Datetime|The date on which the loyalty program member last renewed their membership.|55.0|
|`membershipNumber`|String|The membership number of the loyalty program member.|55.0|
|`referredBy`|String|The membership number of the loyalty program member who referred the member to the loyalty program.|55.0|
|`relatedCorporate​MembershipNumber`|String|The membership number of the Corporate type loyalty program member associate with the member.|55.0|
|`transactionJournal​StatementFrequency`|String|The frequency at which transaction journal statements must be delivered to the member.|55.0|
|`transactionJournalStatement​LastGeneratedDate`|Datetime|The date on which the member's last transaction journal statement was generated.|55.0|
|`transactionJournalStatementMethod`|String|The method used to deliver transaction journal statements to the member.|55.0|

