---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5126f2e5ba18bad5ab3735400218285b30432d0b28ec3b0703502f873edd48e1
title: TransactionJournal DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-transactionjournal_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-transactionjournal_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f539385554e2823488cc3968b6d6f13d618e45e285943542fadd3b4dbe513bb2
products:
  - Data 360
---
# TransactionJournal DLO Mappings

The TransactionJournal object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for TransactionJournal](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/TransactionJournal_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the LoyaltyTransactionJournal DMO Object
The TransactionJournal DLO is mapped to the [LoyaltyTransactionJournal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-loyaltytransactionjournaldmo-dmo.md).


![Mapping diagram for TransactionJournal DLO to LoyaltyTransactionJournal DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/TransactionJournal_to_LoyaltyTransactionJournalDmo_def_v3.svg '{"class": "image-lg"}')
* The TransactionJournal DLO field **ActivityDate** maps to the LoyaltyTransactionJournal DMO Object **ActivityDate** field.
* The TransactionJournal DLO field **BookedFareClass** maps to the LoyaltyTransactionJournal DMO Object **BookedFareClassId** field.
* The TransactionJournal DLO field **BookedRoomType** maps to the LoyaltyTransactionJournal DMO Object **BookedRoomTypeId** field.
* The TransactionJournal DLO field **BookingDate** maps to the LoyaltyTransactionJournal DMO Object **BookingDate** field.
* The TransactionJournal DLO field **Brand** maps to the LoyaltyTransactionJournal DMO Object **BrandId** field.
* The TransactionJournal DLO field **CreatedDate** maps to the LoyaltyTransactionJournal DMO Object **CreatedDate** field.
* The TransactionJournal DLO field **DataSource** maps to the LoyaltyTransactionJournal DMO Object **DataSourceId** field.
* The TransactionJournal DLO field **DataSourceObject** maps to the LoyaltyTransactionJournal DMO Object **DataSourceObjectId** field.
* The TransactionJournal DLO field **FlightNumber** maps to the LoyaltyTransactionJournal DMO Object **FlightNumber** field.
* The TransactionJournal DLO field **Id** maps to the LoyaltyTransactionJournal DMO Object **Id** field.
* The TransactionJournal DLO field **Industry** maps to the LoyaltyTransactionJournal DMO Object **IndustryId** field.
* The TransactionJournal DLO field **JournalDate** maps to the LoyaltyTransactionJournal DMO Object **JournalDate** field.
* The TransactionJournal DLO field **JournalReason** maps to the LoyaltyTransactionJournal DMO Object **ReasonText** field.
* The TransactionJournal DLO field **LastModifiedDate** maps to the LoyaltyTransactionJournal DMO Object **LastModifiedDate** field.
* The TransactionJournal DLO field **Name** maps to the LoyaltyTransactionJournal DMO Object **NameInterfaceField** field.
* The TransactionJournal DLO field **PaymentMethod** maps to the LoyaltyTransactionJournal DMO Object **PaymentMethodId** field.
* The TransactionJournal DLO field **ProductCategoryId** maps to the LoyaltyTransactionJournal DMO Object **ProductCategoryId** field.
* The TransactionJournal DLO field **ProductId** maps to the LoyaltyTransactionJournal DMO Object **ProductId** field.
* The TransactionJournal DLO field **Quantity** maps to the LoyaltyTransactionJournal DMO Object **TransactionQuantity** field.
* The TransactionJournal DLO field **ReferenceRecordId** maps to the LoyaltyTransactionJournal DMO Object **ExternalRecordId** field.
* The TransactionJournal DLO field **TransactionAmount** maps to the LoyaltyTransactionJournal DMO Object **TransactionAmount** field.
* The TransactionJournal DLO field **TransactionLocation** maps to the LoyaltyTransactionJournal DMO Object **TransactionSourceId** field.
* The TransactionJournal DLO field **TraveledFareClass** maps to the LoyaltyTransactionJournal DMO Object **TraveledFareClassId** field.
* The TransactionJournal DLO field **UsageType** maps to the LoyaltyTransactionJournal DMO Object **UsageType** field.
* The TransactionJournal DLO field **VoucherCode** maps to the LoyaltyTransactionJournal DMO Object **VoucherCodeText** field.
* The TransactionJournal DLO field **CouponId** maps to the LoyaltyTransactionJournal DMO Object **CouponId** field.
* The TransactionJournal DLO field **OfferId** maps to the LoyaltyTransactionJournal DMO Object **OfferId** field.
* The TransactionJournal DLO field **AccountId** maps to the LoyaltyTransactionJournal DMO Object **PartyId** field.
* The TransactionJournal DLO field **IsParentTransaction** maps to the LoyaltyTransactionJournal DMO Object **IsParentTransaction** field.
* The TransactionJournal DLO field **CreatedById** maps to the LoyaltyTransactionJournal DMO Object **CreatedById** field.
* The TransactionJournal DLO field **ReferredPartyId** maps to the LoyaltyTransactionJournal DMO Object **AccountContactId** field.
* The TransactionJournal DLO field **RelatedJournalId** maps to the LoyaltyTransactionJournal DMO Object **RelatedLoyaltyTransactionJournalId** field.
* The TransactionJournal DLO field **LoyaltyProgramId** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyProgramId** field.
* The TransactionJournal DLO field **JournalTypeId** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyJournalTypeId** field.
* The TransactionJournal DLO field **JournalSubTypeId** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyJournalSubtypeId** field.
* The TransactionJournal DLO field **Status** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyTransactionJournalStatus** field.
* The TransactionJournal DLO field **TransactionLocation** maps to the LoyaltyTransactionJournal DMO Object **TransactionLocationName** field.
* The TransactionJournal DLO field **Channel** maps to the LoyaltyTransactionJournal DMO Object **SalesChannelId** field.
* The TransactionJournal DLO field **PartnerId** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyProgramPartnerId** field.
* The TransactionJournal DLO field **Establishment** maps to the LoyaltyTransactionJournal DMO Object **EstablishmentName** field.
* The TransactionJournal DLO field **MemberId** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyProgramMemberId** field.
* The TransactionJournal DLO field **PromotionId** maps to the LoyaltyTransactionJournal DMO Object **PromotionId** field.
* The TransactionJournal DLO field **ReferralId** maps to the LoyaltyTransactionJournal DMO Object **ReferralId** field.
* The TransactionJournal DLO field **TotalPromotionDiscount** maps to the LoyaltyTransactionJournal DMO Object **TotalPromotionDiscountAmount** field.
