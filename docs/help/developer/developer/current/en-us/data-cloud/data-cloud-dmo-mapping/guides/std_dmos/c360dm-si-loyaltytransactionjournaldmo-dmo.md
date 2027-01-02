---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19c1910754b6d09bb48272f3e063cff71590ea6b723659c3bf2e037915bd2464
title: Loyalty Transaction Journal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltytransactionjournaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb64c60f166a778ea4779da74a22e363e2e358c251971e7bead0c8670a4eeb30
products:
  - Data 360
---
# Loyalty Transaction Journal DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyTransactionJournal__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **LoyaltyProgramCorporateMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **LoyaltyJournalSubtypeId** has a FOREIGNKEY relationship with the [Loyalty Journal Subtype DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournalsubtypedmo-dmo.md) `Id` field.
- **ProductCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.
- **LoyaltyJournalTypeId** has a FOREIGNKEY relationship with the [Loyalty Journal Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournaltypedmo-dmo.md) `Id` field.
- **ReferralId** has a FOREIGNKEY relationship with the [Referral DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referraldmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Email Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Device Application Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationengagementdmo-dmo.md) `Id` field.
- **BrandId** has a FOREIGNKEY relationship with the [Brand DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-branddmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Website Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websiteengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Web Search Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websearchengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Shopping Cart Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productorderengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Product Browse Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productbrowseengagementdmo-dmo.md) `Id` field.
- **EngagementId** has a FOREIGNKEY relationship with the [Message Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-messageengagementdmo-dmo.md) `Id` field.
- **LoyaltyProgramId** has a FOREIGNKEY relationship with the [Loyalty Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramdmo-dmo.md) `Id` field.
- **SalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Master Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-masterproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Goods Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Bundle Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bundleproductdmo-dmo.md) `Id` field.
- **PaymentMethodId** has a FOREIGNKEY relationship with the [Voucher DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdmo-dmo.md) `Id` field.
- **LoyaltyProgramReferredMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **RelatedLoyaltyTransactionJournalId** has a FOREIGNKEY relationship with the [Loyalty Transaction Journal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.md) `Id` field.
- **CouponId** has a FOREIGNKEY relationship with the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.md) `Id` field.
- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActivityDate](#activitydate)
- [BenefitActionProcessTypeId](#benefitactionprocesstypeid)
- [BookedFareClassId](#bookedfareclassid)
- [BookedRoomTypeId](#bookedroomtypeid)
- [BookingDate](#bookingdate)
- [BrandId](#brandid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponId](#couponid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [CurrencyId](#currencyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementId](#engagementid)
- [EstablishmentName](#establishmentname)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FinancialTransactionTypeId](#financialtransactiontypeid)
- [FlightNumber](#flightnumber)
- [Id](#id)
- [IndustryId](#industryid)
- [IndustryTypeText](#industrytypetext)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceDate](#invoicedate)
- [IsParentTransaction](#isparenttransaction)
- [JournalDate](#journaldate)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_BrandId](#kq_brandid)
- [KQ_CouponId](#kq_couponid)
- [KQ_EngagementId](#kq_engagementid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyJournalSubtypeId](#kq_loyaltyjournalsubtypeid)
- [KQ_LoyaltyJournalTypeId](#kq_loyaltyjournaltypeid)
- [KQ_LoyaltyProgramCorporateMemberId](#kq_loyaltyprogramcorporatememberid)
- [KQ_LoyaltyProgramId](#kq_loyaltyprogramid)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [KQ_LoyaltyProgramReferredMemberId](#kq_loyaltyprogramreferredmemberid)
- [KQ_OfferId](#kq_offerid)
- [KQ_PaymentMethodId](#kq_paymentmethodid)
- [KQ_ProductCategoryId](#kq_productcategoryid)
- [KQ_ProductId](#kq_productid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_ReferralId](#kq_referralid)
- [KQ_RelatedLoyaltyTransactionJournalId](#kq_relatedloyaltytransactionjournalid)
- [KQ_SalesOrderProductId](#kq_salesorderproductid)
- [LastModifiedDate](#lastmodifieddate)
- [LocationId](#locationid)
- [LoyaltyJournalSubtypeId](#loyaltyjournalsubtypeid)
- [LoyaltyJournalTypeId](#loyaltyjournaltypeid)
- [LoyaltyProgramCorporateMemberId](#loyaltyprogramcorporatememberid)
- [LoyaltyProgramId](#loyaltyprogramid)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [LoyaltyProgramReferredMemberId](#loyaltyprogramreferredmemberid)
- [LoyaltyTransactionJournalStatus](#loyaltytransactionjournalstatus)
- [Name](#name)
- [OfferId](#offerid)
- [PartyId](#partyid)
- [PaymentMethodId](#paymentmethodid)
- [PaymentMethodTypeId](#paymentmethodtypeid)
- [ProductCategoryId](#productcategoryid)
- [ProductId](#productid)
- [PromotionId](#promotionid)
- [ReasonText](#reasontext)
- [RedeemedPointsExpiryInfoText](#redeemedpointsexpiryinfotext)
- [ReferralCodeText](#referralcodetext)
- [ReferralId](#referralid)
- [RelatedLoyaltyTransactionJournalId](#relatedloyaltytransactionjournalid)
- [SalesChannelId](#saleschannelid)
- [SalesOrderProductId](#salesorderproductid)
- [TotalPromotionDiscountAmount](#totalpromotiondiscountamount)
- [TransactionAmount](#transactionamount)
- [TransactionLocationName](#transactionlocationname)
- [TransactionQuantity](#transactionquantity)
- [TransactionQuantityUOM](#transactionquantityuom)
- [TransactionSourceId](#transactionsourceid)
- [TravelDestinationName](#traveldestinationname)
- [TravelDistanceNumber](#traveldistancenumber)
- [TravelDistanceUOM](#traveldistanceuom)
- [TraveledFareClassId](#traveledfareclassid)
- [TravelOriginName](#traveloriginname)
- [UsageType](#usagetype)
- [VoucherCodeText](#vouchercodetext)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** An individual who has a role specific to an Account.

### ActivityDate

- **Field API Name:** `ssot__ActivityDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the journal transaction occurred.

### BenefitActionProcessTypeId

- **Field API Name:** `ssot__BenefitActionProcessTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BookedFareClassId

- **Field API Name:** `ssot__BookedFareClassId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BookedRoomTypeId

- **Field API Name:** `ssot__BookedRoomTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BookingDate

- **Field API Name:** `ssot__BookingDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the member booked lodging, using program benefits.

### BrandId

- **Field API Name:** `ssot__BrandId__c`
- **Data Type:** TEXT
- **Description:** The sum of name, term, design, symbol, and other feature that identifies one good or service as distinct from those of other sellers or other Internal Organizations within the same organization.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponId

- **Field API Name:** `ssot__CouponId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CurrencyId

- **Field API Name:** `ssot__CurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementId

- **Field API Name:** `ssot__EngagementId__c`
- **Data Type:** TEXT
- **Description:** Details about a specific Engagement Vehicle having a specific target and Engagement Channel Action. For example details about the opening of an email message sent to a specific individual on a particular date.

### EstablishmentName

- **Field API Name:** `ssot__EstablishmentName__c`
- **Data Type:** TEXT
- **Description:** Describes a business where a loyalty transaction took place.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinancialTransactionTypeId

- **Field API Name:** `ssot__FinancialTransactionTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FlightNumber

- **Field API Name:** `ssot__FlightNumber__c`
- **Data Type:** TEXT
- **Description:** An id or name assigned by an airline to a travel route.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyTransactionJournal record. Maximum size is 36 characters.

### IndustryId

- **Field API Name:** `ssot__IndustryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IndustryTypeText

- **Field API Name:** `ssot__IndustryTypeText__c`
- **Data Type:** TEXT
- **Description:** Economic activity, often related to manufacturing or the processing of raw materials. Example values: Mining, Banking, Real Estate.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceDate

- **Field API Name:** `ssot__InvoiceDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the invoice date.

### IsParentTransaction

- **Field API Name:** `IsParentTransaction__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the transction journal record is for the parent transaction of an activity.

### JournalDate

- **Field API Name:** `ssot__JournalDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the loyalty transaction entry posted to the account ledger.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_BrandId

- **Field API Name:** `KQ_BrandId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BrandId

### KQ_CouponId

- **Field API Name:** `KQ_CouponId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponId

### KQ_EngagementId

- **Field API Name:** `KQ_EngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyJournalSubtypeId

- **Field API Name:** `KQ_LoyaltyJournalSubtypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyJournalSubtypeId

### KQ_LoyaltyJournalTypeId

- **Field API Name:** `KQ_LoyaltyJournalTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyJournalTypeId

### KQ_LoyaltyProgramCorporateMemberId

- **Field API Name:** `KQ_LoyaltyProgramCorporateMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramCorporateMemberId

### KQ_LoyaltyProgramId

- **Field API Name:** `KQ_LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramId

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### KQ_LoyaltyProgramReferredMemberId

- **Field API Name:** `KQ_LoyaltyProgramReferredMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramReferredMemberId

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### KQ_PaymentMethodId

- **Field API Name:** `KQ_PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentMethodId

### KQ_ProductCategoryId

- **Field API Name:** `KQ_ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCategoryId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_ReferralId

- **Field API Name:** `KQ_ReferralId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferralId

### KQ_RelatedLoyaltyTransactionJournalId

- **Field API Name:** `KQ_RelatedLoyaltyTransactionJournalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedLoyaltyTransactionJournalId

### KQ_SalesOrderProductId

- **Field API Name:** `KQ_SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyJournalSubtypeId

- **Field API Name:** `ssot__LoyaltyJournalSubtypeId__c`
- **Data Type:** TEXT
- **Description:** Within Loyalty Journal Types such as accural, redemption and signup, finer-grained types can be defined, for example watched video, product purchase, or product review.

### LoyaltyJournalTypeId

- **Field API Name:** `ssot__LoyaltyJournalTypeId__c`
- **Data Type:** TEXT
- **Description:** Types of Loyalty Transaction Journal entries include: accrual, redemption, signup and expiration.

### LoyaltyProgramCorporateMemberId

- **Field API Name:** `ssot__LoyaltyProgramCorporateMemberId__c`
- **Data Type:** TEXT
- **Description:** A membership in the Loyalty Program that's  associated with employment at a corporation.

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** A marketing strategy designed to encourage customers to continue to shop at or use the services of a business associated with the program.

### LoyaltyProgramMemberId

- **Field API Name:** `ssot__LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** A person who has joined a Loyalty Program.

### LoyaltyProgramPartnerId

- **Field API Name:** `ssot__LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Another organization that's  integrated into the Loyalty Program offering point redemption or co-marketing product lines.

### LoyaltyProgramReferredMemberId

- **Field API Name:** `ssot__LoyaltyProgramReferredMemberId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyTransactionJournalStatus

- **Field API Name:** `ssot__LoyaltyTransactionJournalStatus__c`
- **Data Type:** TEXT
- **Description:** Values for Loyalty Transaction Journal Status may include: Unposted, Posted and Deleted.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Transaction Journal.

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** The Account, Contact for whom the transaction journal is created.

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PaymentMethodTypeId

- **Field API Name:** `ssot__PaymentMethodTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductCategoryId

- **Field API Name:** `ssot__ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** The category of the product associated with the booking.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### PromotionId

- **Field API Name:** `PromotionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** Why the journal entry was created.

### RedeemedPointsExpiryInfoText

- **Field API Name:** `ssot__RedeemedPointsExpiryInfoText__c`
- **Data Type:** TEXT
- **Description:** The details of the points that are redeemed in a transaction and their corresponding expiration dates.

### ReferralCodeText

- **Field API Name:** `ssot__ReferralCodeText__c`
- **Data Type:** TEXT
- **Description:** The referral code that was provided by the contact for the purchase.

### ReferralId

- **Field API Name:** `ssot__ReferralId__c`
- **Data Type:** TEXT
- **Description:** The associated referral for the transaction journal.

### RelatedLoyaltyTransactionJournalId

- **Field API Name:** `ssot__RelatedLoyaltyTransactionJournalId__c`
- **Data Type:** TEXT
- **Description:** A collection of  transactions related to a Loyalty Program.

### SalesChannelId

- **Field API Name:** `ssot__SalesChannelId__c`
- **Data Type:** TEXT
- **Description:** Which channel is used to sell goods. For example, Web Store, Retail Store, Street Faire.

### SalesOrderProductId

- **Field API Name:** `ssot__SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** A component of a Sales Order that identifies a product or service that's  sold to the customer.

### TotalPromotionDiscountAmount

- **Field API Name:** `TotalPromotionDiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of discount provided by the associated promotion for the transaction journal.

### TransactionAmount

- **Field API Name:** `ssot__TransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount that can be attributed to the exchange of goods, services or loyalty currency for this transaction journal entry.

### TransactionLocationName

- **Field API Name:** `ssot__TransactionLocationName__c`
- **Data Type:** TEXT
- **Description:** A place associated with the loyalty transaction.

### TransactionQuantity

- **Field API Name:** `ssot__TransactionQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of items purchased.

### TransactionQuantityUOM

- **Field API Name:** `ssot__TransactionQuantityUOM__c`
- **Data Type:** TEXT
- **Description:** Defines whether the item purchased was a single item, package, case or other unit of measure.

### TransactionSourceId

- **Field API Name:** `TransactionSourceId__c`
- **Data Type:** TEXT
- **Description:** The associated record id of the retail store, location, or webstore where the transaction journal has originated.

### TravelDestinationName

- **Field API Name:** `ssot__TravelDestinationName__c`
- **Data Type:** TEXT
- **Description:** Describes the final point for a loyalty journal transaction involving travel.

### TravelDistanceNumber

- **Field API Name:** `ssot__TravelDistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Quantifies the number of miles or kilometers traveled.

### TravelDistanceUOM

- **Field API Name:** `ssot__TravelDistanceUOM__c`
- **Data Type:** TEXT
- **Description:** Defines whether the Travel Distance Number is miles, kilometers,

### TraveledFareClassId

- **Field API Name:** `ssot__TraveledFareClassId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TravelOriginName

- **Field API Name:** `ssot__TravelOriginName__c`
- **Data Type:** TEXT
- **Description:** Describes the beginning point for a loyalty journal transaction involving travel.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The business usage associated with the record.

### VoucherCodeText

- **Field API Name:** `ssot__VoucherCodeText__c`
- **Data Type:** TEXT
- **Description:** The associated voucher code for the transaction record.
