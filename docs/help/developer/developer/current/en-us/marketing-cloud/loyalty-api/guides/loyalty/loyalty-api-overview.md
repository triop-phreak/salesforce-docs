---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1de14f966beb3331b223b7f74f79c9ea8265fd553f1f55e26bd2858d0ac3734c
title: Loyalty Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-api-overview.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31012896619979c61d9cb632528aad79d1912795ed95bb53751f7ba909a7b312
products:
  - Loyalty Management
---

# Loyalty Management Standard Objects

Loyalty Management data model provides objects and fields to create and manage loyalty programs for your organization. Use the objects to manage partners and members, track members' activities, reward members, and manage promotions.

In addition to the standard objects included with the Loyalty Management license, the standard objects included with the Salesforce platform licenses enabled in your Org are available out-of-the-box.

**warning:** When you customize standard fields, we recommend that you don’t change the API names of the default picklist values.

-   **[Loyalty Management Data Model](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-management-data-model.md)**  


    Learn about the objects and relationships within the Loyalty Management data model.

-   **[Loyalty Clubs Data Model](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-clubs-data-model.md)**  


    Clubs are interest-based membership initiatives designed to provide exclusive benefits and privileges to customers.

-   **[AnalyticsDatasetDefinition](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-api-objects-analyticsdatasetdefinition.md)**  


    Represents the datasets used for analytics, such as those in CRM Analytics and Tableau. This object is available in API version 65.0 and later. 

-   **[Benefit](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-benefit.md)**  


    Represents information about benefits associated with the loyalty program. Benefits are mapped to the members based on the tier or other program rules. This object is available in API version 51.0 and later.

-   **[BenefitParameterValue](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-benefitparametervalue.md)**  


    Represents the runtime value of a parameter that's used when executing a flow for benefit action. This object is available in API version 52.0 and later.

-   **[BenefitType](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-benefittype.md)**  


    Represents information about the type of benefits such as Support Benefits available to the loyalty program member. This object is available in API version 51.0 and later.

-   **[BusinessLimitPendingTrxn](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-businesslimitpendingtrxn.md)**  


    Represents transient usage records that reserve a portion of the business limit for a transaction. If the transaction fails, these reserved portions are freed up for future use. This object is available in API version 67.0 and later.

-   **[BusinessLimitSpecification](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-businesslimitspecification.md)**  


    Represents a business limit and its metadata, including the context definition that maps a limit record to the limit framework. This object is available in API version 67.0 and later.

-   **[BusinessLimitTracker](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-businesslimittracker.md)**  


    Represents a specific business limit instance that tracks the current usage. This object is available in API version 67.0 and later.

-   **[DigitalPass](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-digitalpass.md)**  


    Represents a user-facing representation generated from a digital pass template. It contains specific, relevant data, such as a membership number or voucher details, making each pass unique to the user. This pass can be optionally stored in a mobile or digital wallet. This object is available in API version 66.0 and later.

-   **[DigitalPassRegDvc](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-digitalpassregdvc.md)**  


    Represents the registration details of a digital pass on a user's device, including the device library identifier and push token required to deliver real-time push updates when pass data changes.

-   **[DigitalPassTemplate](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-digitalpasstemplate.md)**  


    Represents a template for creating digital passes, such as loyalty membership cards or coupons. It outlines the pass's design, data fields, and functionality, enabling the generation of multiple unique passes from a single, reusable template. This object is available in API version 66.0 and later.

-   **[DigitalPassTmplParameter](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-digitalpasstmplparameter.md)**  


    Represents a specific, configurable data field within a digital pass template. It defines the content type such as text, date, or image, and properties such as label and visibility, for a particular section of the pass. This object is available in API version 66.0 and later.

-   **[GameDefinition](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-gamedefinition.md)**  


    Represents information about a game that's offered as a reward to customers and loyalty program members. This object is available in API version 60.0 and later.

-   **[GameParticipant](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-gameparticipant.md)**  


    Represents a junction between a game definition and a participant who is either an account, a contact, or a loyalty program member. This object is available in API version 60.0 and later.

-   **[GameParticipantReward](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-gameparticipantreward.md)**  


    Represents the reward that’s provided to a participant after they’ve played a game. This object is available in API version 60.0 and later.

-   **[GameReward](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-gamereward.md)**  


    The reward that’s offered to participants of a game. This object is available in API version 60.0 and later.

-   **[JournalReason](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-journalreason.md)**  


     Represents a view that specifies the reason for the action that created a transaction journal. This object is available in API version 51.0 and later.

-   **[JournalSubType](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-journalsubtype.md)**  


    Represents the subcategory of transaction journal. This object is available in API version 51.0 and later.

-   **[JournalType](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-journaltype.md)**  


    Represents the category of transactions. This object is available in API version 51.0 and later.

-   **[LoyaltyAggrPointExprLedger](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyaggrpointexprledger.md)**  


    Represents information about non-qualifying currency points that expire based on a fixed model tier group. This object is available in API version 54.0 and later.

-   **[LoyaltyLedger](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyledger.md)**  


    Records the points that have been credited or debited for a member across the transactions. This object is available in API version 51.0 and later.

-   **[LoyaltyLedgerTraceability](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyledgertraceability.md)**  


    Represents a tracker for the loyalty ledger. The debit ledger consumes points from the linked credit ledger for a member redemption or an accrual cancellation. This object is available in API version 62.0 and later.

-   **[LoyaltyMemberCurrency](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembercurrency.md)**  


    Represents the information about point balance for a member and a particular currency. This object is available in API version 51.0 and later.

-   **[LoyaltyMembershipLifecycle](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembershiplifecycle.md)**  


    Represents information about a member's lifecycle in the loyalty program. This object is available in API version 57.0 and later.

-   **[LoyaltyMemberTier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembertier.md)**  


     Represents information about the current tier of the member across tier groups. This object is available in API version 51.0 and later.

-   **[LoyaltyPartnerProduct](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypartnerproduct.md)**  


    Represents products and product categories offered by loyalty partners. This object is available in API version 51.0 and later.

-   **[LoyaltyPgmCurrencyExtPrd](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmcurrencyextprd.md)**  


    Represents an additional timeframe beyond the standard expiration date for redeeming or reinstating points. It enables tier-based flexibility, allowing certain members more time to utilize their points before they are forfeited. This object is available in API version 67.0 and later.

-   **[LoyaltyPgmCurrencySubtype](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmcurrencysubtype.md)**  


    Represents a subtype of a fixed-model non-qualifying loyalty program currency. This object is available in API version 61.0 and later.

-   **[LoyaltyPgmEngmtAttribute](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmengmtattribute.md)**  


    Represents information about an engagement attribute for a loyalty program. This object is available in API version 55.0 and later.

-   **[LoyaltyPgmEngmtAttrProm](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmengmtattrprom.md)**  


    Represents a junction between Loyalty Program Engagement Attribute and Promotion. Associate an engagement attribute with a promotion if you want to track the engagement attribute during the promotion period. This object is available in API version 55.0 and later.

-   **[LoyaltyPgmGroupMbrRlnsp](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmgroupmbrrlnsp.md)**  


    Represents a junction between a Corporate or Individual type loyalty program member who is part of a group and the Group type loyalty program member. This object is available in API version 53.0 and later.

-   **[LoyaltyPgmMbrAttributeVal](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmmbrattributeval.md)**  


    Represents information about the value reached by a loyalty program member for an engagement attribute. This object is available in API version 55.0 and later.

-   **[LoyaltyPgmMbrLinkedPtnr](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-loyaltypgmmbrlinkedptnr.md)**  


    Represents the association between a loyalty program member and their membership with a partner. It acts as an association that facilitates points accrual and data exchange in a joint loyalty program. This object is available in API version 66.0 and later.

-   **[LoyaltyPgmMbrPromEligView](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmmbrpromeligview.md)**  


    Represents a virtual object that provides a consolidated view of the loyalty program member’s eligibility for a promotion and their enrollment status in eligible promotions. This object is available in API version 56.0 and later.

-   **[LoyaltyPgmPartnerCurrency](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmpartnercurrency.md)**  


    Represents a junction between a loyalty program partner and a loyalty program currency. This object is available in API version 55.0 and later.

-   **[LoyaltyPgmPartnerPromotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmpartnerpromotion.md)**  


    Represents a junction between the Promotion and Loyalty Program Partner objects. This object is available in API version 55.0 and later.

-   **[LoyaltyPgmPtnrLdgrSummary](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmptnrldgrsummary.md)**  


    Represents the aggregated ledger used by a loyalty program to credit points to or debit points from a prepaid partner's points pack. This ledger can also be used to add or deduct the monetary value of points from the postpaid partner's bill. This object is available in API version 55.0 and later.

-   **[LoyaltyPgmPtnrPrepaidPack](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmptnrprepaidpack.md)**  


    Represents information about a prepaid set of points purchased by a loyalty program partner. This object is available in API version 55.0 and later.

-   **[LoyaltyProgram](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogram.md)**  


    Represents the loyalty program within an organization. All the information related to members, tiers, tier groups, program currencies, vouchers, benefits, partners, promotions, transactions are associated with the program. This object is available in API version 51.0 and later.

-   **[LoyaltyProgramBadge](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrambadge.md)**  


    Represents information about the badge that's associated with a loyalty program. This object is available in API version 56.0 and later.

-   **[LoyaltyProgramCurrency](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramcurrency.md)**  


    Represents qualifying and non-qualifying currencies associated with the program. Qualifying currency represents the engagement of a member with the program and it’s associated with a tier group. Non-qualifying currency represent the points that the member earns for redemption. This object is available in API version 51.0 and later.

-   **[LoyaltyProgramCurrencyTier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramcurrencytier.md)**  


    Repesents a junction between non-qualifying loyalty program currency and loyalty tier. This object is available in API version 61.0 and later.

-   **[LoyaltyProgramJournalType](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramjournaltype.md)**  


    Represents an activity that resets points validity for currencies with an activity-based expiration model. This object is available in API version 67.0 and later.

-   **[LoyaltyProgramMbrPromotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammbrpromotion.md)**  


    Represents details about the promotions to be applied for a loyalty program member. Tracks the enrollment status, promotion status, and progress for a promotion of a member. This object is available in API version 51.0 and later.

-   **[LoyaltyProgramMember](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammember.md)**  


    Represents information about member who belongs to a loyalty program. The member can be individual or corporate type. This object is available in API version 51.0 and later.

-   **[LoyaltyProgramMemberBadge](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammemberbadge.md)**  


    Represents a badge that’s assigned to a loyalty program member. This object is available in API version 56.0 and later.

-   **[LoyaltyProgramMemberCase](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammembercase.md)**  


    Represents a junction between a loyalty program member and a case. This object is available in API version 52.0 and later.

-   **[LoyaltyProgramMemberMerge](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammembermerge.md)**  


    Represents information about merged loyalty program memberships. This object is available in API version 56.0 and later.

-   **[LoyaltyProgramMemberMergeData](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammembermergedata.md)**  


    Represents source member data for a loyalty program member merge operation. Each record stores a bounded dataset of a specific entity type, used to process merge and unmerge operations.

-   **[LoyaltyProgramPartner](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrampartner.md)**  


    Represents partners that are associated with a given loyalty program. Partners can be an accrual partner, a redemption partner, or both. This object is available in API version 51.0 and later.

-   **[LoyaltyProgramPartnerLedger](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrampartnerledger.md)**  


    Represents the ledger used by a loyalty program to credit points to or debit points from a prepaid partner's points pack or from a postpaid partner’s point balance. This ledger can also be used to add or deduct the monetary value of points from the partner's postpaid bill. This object is available in API version 55.0 and later.

-   **[LoyaltyProgramProcess](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramprocess.md)**  


    Represents information about loyalty program processes that determine how transaction journals are processed. This object is available in API version 54.0 and later.

-   **[LoyaltyProgramWidget](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramwidget.md)**  


    Represents the configuration of a widget that a user can apply to the out-of-the-box widget templates and FlexCards provided by Omnistudio. The configuration helps implement custom UI changes, such as promotion type, promotion tag line, and so on for a user. This object is available in API version 57.0 and later.

-   **[LoyaltyTier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytier.md)**  


    Represents information about tiers of a loyalty program. A tier group has a set of tiers in a sequential order. This object is available in API version 51.0 and later.

-   **[LoyaltyTierBenefit](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytierbenefit.md)**  


    A junction object that associates the loyalty benefits with the loyalty program tiers. This object is available in API version 51.0 and later.

-   **[LoyaltyTierEligibilitySrc](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-loyaltytiereligibilitysrc.md)**  


    Represents the customer groups that are eligible for club membership.  This object is available in API version 64.0 and later.

-   **[LoyaltyTierGroup](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytiergroup.md)**  


    Represents information about tier groups of a loyalty program. Tier group categorizes members based on their loyalty points. This object is available in API version 51.0 and later.

-   **[LoyaltyTierMshpFeeOption](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytiermshpfeeoption.md)**  


    Represents the options by which members can pay for tier or club memberships. This object is available in API version 63.0 and later.

-   **[LoyaltyTierPromotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytierpromotion.md)**  


    Represents a junction between a member tier and a loyalty promotion. This object is available in API version 63.0 and later.

-   **[MemberBenefit](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-memberbenefit.md)**  


    Represents details about a benefit that’s assigned to a loyalty program member and has a benefit action that’s triggered. This object is available in API version 51.0 and later.

-   **[NetworkReferencedObject](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-networkreferencedobject.md)**  


    A junction object that associates the loyalty program with the Experience Cloud site. This object is available in API version 51.0 and later.

-   **[Promotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotion.md)**  


    Represents a promotion associated with the loyalty program. It captures the information such as type of the promotion, issue of a voucher or credit points, promotion enrollment, and status of the promotion. This object is available in API version 51.0 and later.

-   **[PromotionActionableList](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotionactionablelist.md)**  


    Represent of a junction between a promotion and an actionable list. This object is available in API version 62.0 and later.

-   **[PromotionLoyaltyPtnrProdt](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotionloyaltyptnrprodt.md)**  


    Represents a relationship between a promotion and a loyalty partner product. It indicates the products or product categories that are applied to a particular promotion. This object is available in API version 51.0 and later.

-   **[PromotionMarketSegment](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotionmarketsegment.md)**  


    Represents a relationship between a promotion and Data 360 segment. It indicates the segments targeted for a particular promotion. This object is available in API version 51.0 and later.

-   **[PromotionPartyUsageDetail](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotionpartyusagedetail.md)**  


    Represents the amount that's discounted by a promotion for a transaction journal. This object is available in API version 60.0 and later.

-   **[TransactionJournal](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-transactionjournal.md)**  


    Represents information about customer or loyalty program member transactions that track activities, engagements, and adjustments. This object is available in API version 51.0 and later.

-   **[Voucher](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-voucher.md)**  


    Represents details about a voucher that's issued to a customer or a loyalty program member. This object is available in API version 51.0 and later.

-   **[VoucherDefinition](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-voucherdefinition.md)**  


    Represents details about a voucher definition that’s used to issue vouchers. This object is available in API version 51.0 and later.


**See Also**  


-   [Object Reference for the Salesforce Platform: Overview of Salesforce Platform Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)
-   [SOAP API Developer Guide: About SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

