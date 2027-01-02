---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 757c2168ab175e9947ec6338b19fec89685142b67dcba9ffa96330763fe6b8c1
title: Promotion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0073249c7013190e80d7ca317b33a868cbf0bcc59dd5f1d5bdc2c368ac689f66
products:
  - Data 360
---
# Promotion DMO

## Object Properties

**Object API Name:** `ssot__Promotion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramId** has a FOREIGNKEY relationship with the [Loyalty Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramdmo-dmo.md) `Id` field.
- **PrimaryCampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **DefaultVoucherDefinitionId** has a FOREIGNKEY relationship with the [Voucher Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdefinitiondmo-dmo.md) `Id` field.
- **LoyaltyProgramCurrencyId** has a FOREIGNKEY relationship with the [Loyalty Program Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.md) `Id` field.
- **LeadId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **PromotionTemplateId** has a FOREIGNKEY relationship with the [Promotion Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiontemplatedmo-dmo.md) `Id` field.


## Fields

- [ActivePromotionStartDate](#activepromotionstartdate)
- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [CumulativeUsageTargetAmount](#cumulativeusagetargetamount)
- [CurrencyId](#currencyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultVoucherDefinitionId](#defaultvoucherdefinitionid)
- [Description](#description)
- [DiscountBuyAmount](#discountbuyamount)
- [DiscountBuyCount](#discountbuycount)
- [DiscountExclusivityTypeId](#discountexclusivitytypeid)
- [DiscountTypeId](#discounttypeid)
- [DiscountValueAmt](#discountvalueamt)
- [DiscountValueCount](#discountvaluecount)
- [DisplayName](#displayname)
- [EndDate](#enddate)
- [EnrollmentEndDate](#enrollmentenddate)
- [EnrollmentStartDate](#enrollmentstartdate)
- [EvaluationOrderRankNbr](#evaluationorderranknbr)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FulfillmentActionId](#fulfillmentactionid)
- [Id](#id)
- [InactivePromotionEndDate](#inactivepromotionenddate)
- [InStoreDisplayEndDate](#instoredisplayenddate)
- [InStoreDisplayStartDate](#instoredisplaystartdate)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAutomatic](#isautomatic)
- [IsCommercePromotion](#iscommercepromotion)
- [IsEnrollmentRequired](#isenrollmentrequired)
- [KQ_DefaultVoucherDefinitionId](#kq_defaultvoucherdefinitionid)
- [KQ_Id](#kq_id)
- [KQ_LeadId](#kq_leadid)
- [KQ_LoyaltyProgramCurrencyId](#kq_loyaltyprogramcurrencyid)
- [KQ_LoyaltyProgramId](#kq_loyaltyprogramid)
- [KQ_PrimaryCampaignId](#kq_primarycampaignid)
- [KQ_PromotionTemplateId](#kq_promotiontemplateid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LeadId](#leadid)
- [LeadSourceId](#leadsourceid)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [LoyaltyProgramId](#loyaltyprogramid)
- [MaximumLiabilityAmount](#maximumliabilityamount)
- [Name](#name)
- [NotesText](#notestext)
- [ObjectiveText](#objectivetext)
- [OwnerId](#ownerid)
- [PointsQuantity](#pointsquantity)
- [PrimaryCampaignId](#primarycampaignid)
- [PromotionalImage](#promotionalimage)
- [PromotionalMessage](#promotionalmessage)
- [PromotionClassId](#promotionclassid)
- [PromotionCodeText](#promotioncodetext)
- [PromotionMarketSegments](#promotionmarketsegments)
- [PromotionMethodId](#promotionmethodid)
- [PromotionReasonId](#promotionreasonid)
- [PromotionStatusId](#promotionstatusid)
- [PromotionTemplateId](#promotiontemplateid)
- [PromotionTypeId](#promotiontypeid)
- [RelatedPromotionId](#relatedpromotionid)
- [ShipmentEndDate](#shipmentenddate)
- [ShipmentStartDate](#shipmentstartdate)
- [StartDate](#startdate)
- [TotalRewardValueAmount](#totalrewardvalueamount)

### ActivePromotionStartDate

- **Field API Name:** `ssot__ActivePromotionStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active promotion start date.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which promotion record belongs.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CumulativeUsageTargetAmount

- **Field API Name:** `ssot__CumulativeUsageTargetAmount__c`
- **Data Type:** DOUBLE
- **Description:** The target value of a promotion of that's  based on frequency of participation.

### CurrencyId

- **Field API Name:** `ssot__CurrencyId__c`
- **Data Type:** TEXT
- **Description:** Mediums of exchange that are allowed within a Loyalty Program such as Points and Miles.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultVoucherDefinitionId

- **Field API Name:** `ssot__DefaultVoucherDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Voucher Definitions are master voucher from which instance vouchers awarded to individuals. The default voucher definition is one of several possible for a promotion.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the promotion.

### DiscountBuyAmount

- **Field API Name:** `ssot__DiscountBuyAmount__c`
- **Data Type:** DOUBLE
- **Description:** The order value before surcharges that's  required  to receive a discount.

### DiscountBuyCount

- **Field API Name:** `ssot__DiscountBuyCount__c`
- **Data Type:** DOUBLE
- **Description:** The quantity that must be purchased to receive a discount or a quantity of free product.

### DiscountExclusivityTypeId

- **Field API Name:** `ssot__DiscountExclusivityTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscountTypeId

- **Field API Name:** `ssot__DiscountTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscountValueAmt

- **Field API Name:** `ssot__DiscountValueAmt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the discount value amt. Do not include currency symbols or commas.

### DiscountValueCount

- **Field API Name:** `ssot__DiscountValueCount__c`
- **Data Type:** DOUBLE
- **Description:** What the Personalizer tries to achieve. Examples include: Recommender Goal, Maximize Revenue, None.

### DisplayName

- **Field API Name:** `ssot__DisplayName__c`
- **Data Type:** TEXT
- **Description:** Display name of the promotion.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### EnrollmentEndDate

- **Field API Name:** `ssot__EnrollmentEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the enrollment end date.

### EnrollmentStartDate

- **Field API Name:** `ssot__EnrollmentStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the enrollment start date.

### EvaluationOrderRankNbr

- **Field API Name:** `ssot__EvaluationOrderRankNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the evaluation order rank nbr. Do not include currency symbols or commas.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FulfillmentActionId

- **Field API Name:** `ssot__FulfillmentActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Promotion record. Maximum size is 36 characters.

### InactivePromotionEndDate

- **Field API Name:** `ssot__InactivePromotionEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the inactive promotion end date.

### InStoreDisplayEndDate

- **Field API Name:** `ssot__InStoreDisplayEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date on which a promotional campaign or marketing materials are physically removed or discontinued within a retail store for customers.

### InStoreDisplayStartDate

- **Field API Name:** `ssot__InStoreDisplayStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date on which a promotional campaign or marketing materials are physically placed or displayed within a retail store for customers to see.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the promotion is active (true) or inactive (false).

### IsAutomatic

- **Field API Name:** `ssot__IsAutomatic__c`
- **Data Type:** TEXT
- **Description:** Whether the promotion is automatic or manual. If the promotion is automatic, it automatically applies to eligible carts with no buyer action required. if the promotion is manual, the buyer applies a coupon to redeem the promotion.

### IsCommercePromotion

- **Field API Name:** `ssot__IsCommercePromotion__c`
- **Data Type:** TEXT
- **Description:** Whether the promotion is a B2B Commerce promotion (true) or not (false).

### IsEnrollmentRequired

- **Field API Name:** `ssot__IsEnrollmentRequired__c`
- **Data Type:** TEXT
- **Description:** true if the promotion can only be applied to persons who have enrolled in it.

### KQ_DefaultVoucherDefinitionId

- **Field API Name:** `KQ_DefaultVoucherDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DefaultVoucherDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LeadId

- **Field API Name:** `KQ_LeadId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadId

### KQ_LoyaltyProgramCurrencyId

- **Field API Name:** `KQ_LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramCurrencyId

### KQ_LoyaltyProgramId

- **Field API Name:** `KQ_LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramId

### KQ_PrimaryCampaignId

- **Field API Name:** `KQ_PrimaryCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryCampaignId

### KQ_PromotionTemplateId

- **Field API Name:** `KQ_PromotionTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionTemplateId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### LeadId

- **Field API Name:** `ssot__LeadId__c`
- **Data Type:** TEXT
- **Description:** A person or company that showed interest in the company's products.

### LeadSourceId

- **Field API Name:** `ssot__LeadSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyProgramCurrencyId

- **Field API Name:** `ssot__LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Mediums of exchange that are allowed within a Loyalty Program such as Points and Miles.

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** A marketing strategy designed to encourage customers to continue to shop at or use the services of a business associated with the program.

### MaximumLiabilityAmount

- **Field API Name:** `MaximumLiabilityAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the maximum liability amount. Do not include currency symbols or commas.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the promotion.

### NotesText

- **Field API Name:** `ssot__NotesText__c`
- **Data Type:** TEXT
- **Description:** General notes about the promotion.

### ObjectiveText

- **Field API Name:** `ssot__ObjectiveText__c`
- **Data Type:** TEXT
- **Description:** More information, if any, about the purpose of the promotion. Maximum size is 255 characters.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created the promotion.

### PointsQuantity

- **Field API Name:** `ssot__PointsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The points awarded on availing the promotion.

### PrimaryCampaignId

- **Field API Name:** `ssot__PrimaryCampaignId__c`
- **Data Type:** TEXT
- **Description:** A campaign is an outbound marketing project that you want to plan, manage, and track. It can be a direct mail program, seminar, print advertisement, email, or other type of marketing initiative.

### PromotionalImage

- **Field API Name:** `ssot__PromotionalImage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the promotional image.

### PromotionalMessage

- **Field API Name:** `ssot__PromotionalMessage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the promotional message.

### PromotionClassId

- **Field API Name:** `ssot__PromotionClassId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionCodeText

- **Field API Name:** `ssot__PromotionCodeText__c`
- **Data Type:** TEXT
- **Description:** The unique code of the promotion.

### PromotionMarketSegments

- **Field API Name:** `ssot__PromotionMarketSegments__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the promotion market segments.

### PromotionMethodId

- **Field API Name:** `ssot__PromotionMethodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionReasonId

- **Field API Name:** `ssot__PromotionReasonId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionStatusId

- **Field API Name:** `ssot__PromotionStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionTemplateId

- **Field API Name:** `PromotionTemplateId__c`
- **Data Type:** TEXT
- **Description:** Unique Identifier for Promotion Template

### PromotionTypeId

- **Field API Name:** `ssot__PromotionTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedPromotionId

- **Field API Name:** `ssot__RelatedPromotionId__c`
- **Data Type:** TEXT
- **Description:** The parent or related promotion associated with this promotion.

### ShipmentEndDate

- **Field API Name:** `ssot__ShipmentEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of shipment/delivery of products under promotion.

### ShipmentStartDate

- **Field API Name:** `ssot__ShipmentStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of shipment/delivery of products under promotion.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.

### TotalRewardValueAmount

- **Field API Name:** `ssot__TotalRewardValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total value that can be accumulated for the promotion.
