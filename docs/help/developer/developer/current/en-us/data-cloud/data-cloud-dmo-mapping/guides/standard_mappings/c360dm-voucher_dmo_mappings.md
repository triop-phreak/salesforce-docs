---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f48e346890e266b107c7f70d31218c44bb80d5f2cf3a8f38b3a5d6bd85c9ad41
title: Voucher DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-voucher_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-voucher_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74fdc1c28ef7c3b2ebb3a4d16eceb527b9ae4fc2b72f69b876e0367587c77d84
products:
  - Data 360
---
# Voucher DLO Mappings

The Voucher object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Voucher](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Voucher_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Voucher DMO Object
The Voucher DLO is mapped to the [Voucher DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-voucherdmo-dmo.md).


![Mapping diagram for Voucher DLO to Voucher DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Voucher_to_VoucherDmo_def_v3.svg '{"class": "image-lg"}')
* The Voucher DLO field **BenefitId** maps to the Voucher DMO Object **LoyaltyBenefitId** field.
* The Voucher DLO field **ContactId** maps to the Voucher DMO Object **AccountContactId** field.
* The Voucher DLO field **CreatedDate** maps to the Voucher DMO Object **CreatedDate** field.
* The Voucher DLO field **DataSourceObject** maps to the Voucher DMO Object **DataSourceObjectId** field.
* The Voucher DLO field **DataSource** maps to the Voucher DMO Object **DataSourceId** field.
* The Voucher DLO field **DiscountPercent** maps to the Voucher DMO Object **DiscountPercent** field.
* The Voucher DLO field **EffectiveDate** maps to the Voucher DMO Object **EffectiveDate** field.
* The Voucher DLO field **ExpirationDate** maps to the Voucher DMO Object **ExpirationDate** field.
* The Voucher DLO field **FaceValue** maps to the Voucher DMO Object **FaceValueAmount** field.
* The Voucher DLO field **Id** maps to the Voucher DMO Object **Id** field.
* The Voucher DLO field **LastModifiedDate** maps to the Voucher DMO Object **LastModifiedDate** field.
* The Voucher DLO field **LoyaltyProgramMemberId** maps to the Voucher DMO Object **LoyaltyProgramMemberId** field.
* The Voucher DLO field **Name** maps to the Voucher DMO Object **NameInterfaceField** field.
* The Voucher DLO field **PromotionId** maps to the Voucher DMO Object **PromotionId** field.
* The Voucher DLO field **Reason** maps to the Voucher DMO Object **NotesText** field.
* The Voucher DLO field **RedeemedValue** maps to the Voucher DMO Object **RedeemedValueAmount** field.
* The Voucher DLO field **RemainingValue** maps to the Voucher DMO Object **RemainingValueAmount** field.
* The Voucher DLO field **Status** maps to the Voucher DMO Object **VoucherStatusId** field.
* The Voucher DLO field **TransactionJournalId** maps to the Voucher DMO Object **LoyaltyTransactionJournalId** field.
* The Voucher DLO field **UseDate** maps to the Voucher DMO Object **UsedDate** field.
* The Voucher DLO field **VoucherDefinitionId** maps to the Voucher DMO Object **VoucherDefinitionId** field.
* The Voucher DLO field **VoucherCode** maps to the Voucher DMO Object **VoucherCodeText** field.
* The Voucher DLO field **CreatedById** maps to the Voucher DMO Object **CreatedById** field.
