---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b741e18ad92f54e3600cac1e45a16c61c74f8f7f0e859bc10d16b1a727aaff86
title: Member Tier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-tier-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-tier-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5c2c6015a679d9798ef9f33737dba73a53939e23fbba3f410f52cbabce0f2b9
products:
  - Loyalty Management
---

# Member Tier

Represents the details of the loyalty program member's associated tiers.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additionalLoyaltyMemberTierFields`|Map\<String, Object>|The details of the custom fields added in the Loyalty Member Tier object.|Small, 55.0|55.0|
|`areTierBenefitsAssigned`|Boolean|Indicates whether the benefits associated with the tier have been assigned to the member (`true`) or not (`false`).|Small, 55.0|55.0|
|`loyaltyMemberTierId`|String|The ID of tier associated with the loyalty program member.|Small, 55.0|55.0|
|`loyaltyMemberTierName`|String|The name of the loyalty member tier.|Small, 55.0|55.0|
|`tierChangeReason`|String|The reason why the member's was assigned the current tier.|Small, 55.0|55.0|
|`tierChangeReasonType`|String|The reason type why the member's was assigned the current tier.|Small, 55.0|55.0|
|`tierEffectiveDate`|String|The date on which the member was assigned the tier.|Small, 55.0|55.0|
|`tierExpirationDate`|String|The date on which the member's current tier expires.|Small, 55.0|55.0|
|`tierGroupId`|String|The ID of the tier group associated with the Loyalty Tier record.|Small, 55.0|55.0|
|`tierGroupName`|String|The name of the tier group.|Small, 55.0|55.0|
|`tierId`|String|The ID of the Loyalty Tier record.|Small, 55.0|55.0|
|`tierSequenceNumber`|Integer|The sequence number of the tier.|Small, 55.0|55.0|

