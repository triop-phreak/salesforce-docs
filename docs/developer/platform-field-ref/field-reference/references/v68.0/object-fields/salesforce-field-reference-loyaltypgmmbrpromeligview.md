---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5c61362cc9f719eb41fec42dccda6f403e7312cf4132112d08e5e03768c0cfd
title: LoyaltyPgmMbrPromEligView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypgmmbrpromeligview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypgmmbrpromeligview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f76a6a6b60736ed54dab87b28f4ef57338efeb2aa12d420642cafebf42b7b92f
products:
  - Salesforce Platform
---

# LoyaltyPgmMbrPromEligView

Represents a virtual object that provides a consolidated view of the loyalty program member’s eligibility for a promotion and their enrollment status in eligible promotions. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPgmMbrPromEligView in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CurrPromotionLiabilityAmt`|Current Promotion Liability Amount|currency| | |18|2|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentPromotionPointsCount`|Current Promotion Points Count|int|9| | | |
|`DefaultVoucherDefinitionId`|Voucher Definition ID|reference| |18| | |
|`Description`|Description|textarea| |1000| | |
|`DoesPromHavePtWithFctr`|Promotion Have Points with Factor|boolean| | | | |
|`EndDate`|End Date|date| | | | |
|`ExternalId`|External ID|string| |255| | |
|`FulfillmentAction`|Fulfillment Action|picklist| |255| | |
|`Id`|Loyalty Program Member Promotion Eligibility View ID|id| |18| | |
|`IsMbrEligBsdCmpnOrSgmt`|Eligible Based on Segment Or Campaign|boolean| | | | |
|`IsPromotionEnrollmentRqr`|Enrollment Required|boolean| | | | |
|`IssuedPromotionVoucherCount`|Issued Promotion Voucher Count|int|9| | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`LoyaltyPromotionType`|Loyalty Promotion Type|picklist| |255| | |
|`MaxPromotionLiabilityAmount`|Maximum Promotion Liability Amount|currency| | |18|2|
|`MaxPromotionVoucherCount`|Maximum Promotion Voucher Count|int|9| | | |
|`MaximumPromotionRewardValue`|Maximum Promotion Reward Value|int|9| | | |
|`MemberEligibilityCategory`|Member Eligibility Category|picklist| |255| | |
|`Objective`|Objective|textarea| |1000| | |
|`PromEnrollmentStartDate`|Promotion Enrollment Start Date|date| | | | |
|`PromotionCumulativeUsageTgt`|Promotion Cumulative Usage Target|int|9| | | |
|`PromotionEnrollmentEndDate`|Promotion Enrollment End Date|date| | | | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`PromotionImageUrl`|Promotion Image URL|url| |255| | |
|`PromotionName`|Name|string| |255| | |
|`PromotionPointFactor`|Promotion Point Factor|double| | |18|0|
|`PromotionTrxnJournalType`|Promotion Transaction Journal Type|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`TotalPromotionRewardPointsVal`|Total Promotion Reward Points Value|int|9| | | |

