---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 928b85318e7591112ad5c085f7f469ecfae14cb3413b25d25aebd7c876cc76f8
title: Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89a318f05a871efbbd5c80967c29c92080b3c877d97c7a569a189010f1072d7d
products:
  - Marketing
---

# Standard Objects

The Referral Marketing and B2B Referral Management data models come with a set of objects and fields to manage referral program information such as program design, advocate and referral details, and rewards. Developers can extend the objects in the data model based on your company’s requirements.

-   **[Objects for B2B and B2C Referral Programs](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-btob-btoc-objects.md)**  


    Objects form the data model foundation for managing referral program information. Discover which objects are available for B2B and B2C referral programs.

-   **[CommunicationChannelTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-communicationchanneltemplate.md)**  


    Represents the template for different communication channels. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

-   **[CommunicationChannelType](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-communicationchanneltype.md)**  


    Represents the type of communication channel such as WhatsApp, SMS, or Telegram. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

-   **[ExtendedReward](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-extendedreward.md)**  


    Represents the instance of an extended reward that's issued to a customer, a partner, or a member. This object is available in API version 64.0 and later.

-   **[ExtendedRewardDefinition](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-extendedrewarddefinition.md)**  


    Represents the definition of an extended reward that is associated with a loyalty program. This object is available in API version 64.0 and later.

-   **[InternalOrgUnitCommChannel](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-internalorgunitcommchannel.md)**  


    Represents the communication channel for the internal organization unit. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

-   **[JournalSubType](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-journalsubtype.md)**  


    Represents a subcategory of transaction journals. Journal subtypes identify the type of advocate or referred party activity for which transaction journals are created. This object is available in API version 59.0 and later.

-   **[JournalType](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-journaltype.md)**  


    Represents a category of transaction journal. Journal types identify the reason for which transaction journals are created. This object is available in API version 59.0 and later.

-   **[LoyaltyPgmEngmtAttribute](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltypgmengmtattribute.md)**  


    Represents an event that’s tracked for advocates. For example, engagement attributes are used to track the number of times advocates have referred their friends or businesses in a day and the number of times advocates have been rewarded for successful referrals. This object is available in API version 59.0 and later.

-   **[LoyaltyPgmMbrAttributeVal](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltypgmmbrattributeval.md)**  


    Represents an advocate’s progress towards to target of an engagement attribute. This object is available in API version 49.0 and later.

-   **[LoyaltyProgram](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltyprogram.md)**  


    Represents the referral program. All records related to the referral program’s promotions, rewards, advocates, and referrals are associated with the referral program. This object is available in API version 59.0 and later.

-   **[LoyaltyProgramMbrPromotion](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltyprogrammbrpromotion.md)**  


    Represents a junction between an advocate and a promotion and is used to track whether an advocate has signed up for a promotion. This object is available in API version 49.0 and later.

-   **[LoyaltyProgramMember](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltyprogrammember.md)**  


    Represents the details of a referral program advocate. This object is available in API version 59.0 and later.

-   **[LoyaltyProgramProcess](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltyprogramprocess.md)**  


    Represents information about a process that processes transaction journals for a referral promotion’s advocates and their referred party’s referral events. This object is available in API version 59.0 and later.

-   **[LoyaltyProgramProcessRule](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltyprogramprocessrule.md)**  


    Represents the details of a rule in a loyalty program process. This object is available in API version 59.0 and later.

-   **[LoyaltyProgramWidget](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-loyaltyprogramwidget.md)**  


    Represents information about a widget that advocates use to enroll in the referral program and refer their friends This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

-   **[OutboundEngagementTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/referral-api-objects-outboundengagementtemplate.md)**  


    Each row represents a reusable template that defines the content, structure, and delivery settings for automated or manual outbound communications, such as emails and messages, to customers or prospects. Use it to standardize and personalize outreach across sales, service, and marketing processes. This object is available in API version 68.0 and later.

-   **[OutboundEngagementTmplView](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/referral-api-objects-outboundengagementtmplview.md)**  


    Represents the details of an outbound engagement template. This object is available in API version 65.0 and later.

-   **[OutboundEngmtContentRsrc](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/referral-api-objects-outboundengmtcontentrsrc.md)**  


    Represents the details of an outbound engagement. This object is available in API version 65.0 and later.

-   **[Promotion](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promotion.md)**  


    Represents information about a referral promotion. This object is available in API version 59.0 and later.

-   **[PromotionMarketSegment](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promotionmarketsegment.md)**  


    Represents a junction between a promotion and a Data Cloud segment. Associate a promotion with a segment when you want only the contacts associated with the segment to join as advocates of the referral promotion. This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

-   **[PromotionStage](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promotionstage.md)**  


    Represents a stage in a referral promotion. This object is available in API version 59.0 and later.

-   **[PromStageCommChannelTmpl](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promstagecommchanneltmpl.md)**  


    Represents a junction between promotion stage and communication channel template. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

-   **[PromotionStageEmailTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promotionstageemailtemplate.md)**  


    Represents a junction between a promotion stage and an email template. When a referral promotion is created, an email template is associated with each stage of the promotion. You can customize the email template for each stage based on your company’s branding. This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

-   **[PromotionStageEvent](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/referral-api-objects-promotionstageevent.md)**  


    Represents the event details associated with creating or updating a promotion stage, including information about the related promotion, promotion code, and target audience. This object is available in API version 65.0 and later.

-   **[PromotionStageTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promotionstagetemplate.md)**  


    Represents the reuseable configuration details of a promotion stage template. This object is available in API version 61.0 and later.

-   **[PromotionTemplate](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promotiontemplate.md)**  


    Represents the JSON configuration and details of a referral promotion template. This object is available in API version 61.0 and later.

-   **[PromTmplExtdRewardDef](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-promtmplextdrewarddef.md)**  


    Represents a junction between promotion template and extended reward definition. This object is available in API version 64.0 and later.

-   **[Referral](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-referral.md)**  


    Represents the details of a referral submitted by an advocate. This object is available in API version 59.0 and later.

-   **[TransactionJournal](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-transactionjournal.md)**  


    Represents the details of an advocate or their referred party's activity. This object is available in API version 49.0 and later.

-   **[Voucher](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-voucher.md)**  


    Represents the details of a voucher that’s issued to an advocate or to a referred friend. This object is available in API version 59.0 and later.

-   **[VoucherDefinition](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/standard-objects/sforce-api-objects-voucherdefinition.md)**  


    Represents information about the voucher template. A voucher definition is used to issue vouchers to advocates and their referred parties. This object is available in API version 59.0 and later.


**See Also**  


-   [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)

