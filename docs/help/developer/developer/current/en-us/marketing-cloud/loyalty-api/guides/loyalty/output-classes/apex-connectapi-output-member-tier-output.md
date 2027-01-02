---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00f8de7a0f8d2f3be691c1fd0fced3ece71ce27685513bf5ae7c876b85fc541f
title: ConnectApi.MemberTierOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/output-classes/apex-connectapi-output-member-tier-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-output-member-tier-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1188902d32b3aaffd4ee4875b2c1ce95a7be60a908018142c0c1c12427f5c052
products:
  - Loyalty Management
---

# ConnectApi.MemberTierOutput

Output representation of the details of the loyalty program member's associated tiers.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`additionalLoyalty​MemberTierFields`|Map\<String, Object>|The details of the custom fields added in the Loyalty Member Tier object.|55.0|
|`areTierBenefits​Assigned`|Boolean|Indicates whether the benefits associated with the tier have been assigned to the member (`true`) or not (`false`).|55.0|
|`loyaltyMemberTierId`|String|The tier ID associated with the loyalty program member.|55.0|
|`loyaltyMemberTierName`|String|The name of the loyalty member tier.|55.0|
|`tierChangeReason`|String|The reason why the member's was assigned the current tier.|55.0|
|`tierChangeReasonType`|String|The reason type why the member's was assigned the current tier.|55.0|
|`tierEffectiveDate`|Datetime|The date on which the member was assigned the tier.|55.0|
|`tierExpirationDate`|Datetime|The date on which the member's current tier expires.|55.0|
|`tierGroupId`|String|The ID of the tier group associated with the Loyalty Tier record.|55.0|
|`tierGroupName`|String|The name of the tier group.|55.0|
|`tierId`|String|The ID of the loyalty tier record.|55.0|
|`tierSequenceNumber`|Integer|The sequence number of the tier.|55.0|

