---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8422013ac36a3b94454fdc8dae4aed399762e29a0c6351744fdd08cec4446f6a
title: LoyaltyLedger DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-loyaltyledger_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-loyaltyledger_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 286287077a4824ffb89a12eaa667e3cb993b7439879cbb3ade7d4c55462b3539
products:
  - Data 360
---
# LoyaltyLedger DLO Mappings

The LoyaltyLedger object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for LoyaltyLedger](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LoyaltyLedger_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the LoyaltyTransactionJournal DMO Object
The LoyaltyLedger DLO is mapped to the [LoyaltyTransactionJournal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-loyaltytransactionjournaldmo-dmo.md).


![Mapping diagram for LoyaltyLedger DLO to LoyaltyTransactionJournal DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LoyaltyLedger_to_LoyaltyTransactionJournalDmo_def_v3.svg '{"class": "image-lg"}')
* The LoyaltyLedger DLO field **ActivityDate** maps to the LoyaltyTransactionJournal DMO Object **ActivityDate** field.
* The LoyaltyLedger DLO field **CreatedDate** maps to the LoyaltyTransactionJournal DMO Object **CreatedDate** field.
* The LoyaltyLedger DLO field **DataSource** maps to the LoyaltyTransactionJournal DMO Object **DataSourceId** field.
* The LoyaltyLedger DLO field **DataSourceObject** maps to the LoyaltyTransactionJournal DMO Object **DataSourceObjectId** field.
* The LoyaltyLedger DLO field **LastModifiedDate** maps to the LoyaltyTransactionJournal DMO Object **LastModifiedDate** field.
* The LoyaltyLedger DLO field **LoyaltyProgramMemberId** maps to the LoyaltyTransactionJournal DMO Object **LoyaltyProgramMemberId** field.
* The LoyaltyLedger DLO field **TransactionJournalId** maps to the LoyaltyTransactionJournal DMO Object **Id** field.

## Mappings to the LoyaltyLedger DMO Object
The LoyaltyLedger DLO is mapped to the [LoyaltyLedger DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-loyaltyledgerdmo-dmo.md).


![Mapping diagram for LoyaltyLedger DLO to LoyaltyLedger DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LoyaltyLedger_to_LoyaltyLedgerDmo_def_v3.svg '{"class": "image-lg"}')
* The LoyaltyLedger DLO field **ActivityDate** maps to the LoyaltyLedger DMO Object **ActivityDateTime** field.
* The LoyaltyLedger DLO field **CreatedDate** maps to the LoyaltyLedger DMO Object **CreatedDate** field.
* The LoyaltyLedger DLO field **DataSource** maps to the LoyaltyLedger DMO Object **DataSourceId** field.
* The LoyaltyLedger DLO field **DataSourceObject** maps to the LoyaltyLedger DMO Object **DataSourceObjectId** field.
* The LoyaltyLedger DLO field **ExpiryDate_Date** maps to the LoyaltyLedger DMO Object **ExpirationDate** field.
* The LoyaltyLedger DLO field **Id** maps to the LoyaltyLedger DMO Object **Id** field.
* The LoyaltyLedger DLO field **LastModifiedDate** maps to the LoyaltyLedger DMO Object **LastModifiedDate** field.
* The LoyaltyLedger DLO field **LoyaltyProgramCurrencyId** maps to the LoyaltyLedger DMO Object **LoyaltyProgramCurrencyId** field.
* The LoyaltyLedger DLO field **LoyaltyProgramMemberId** maps to the LoyaltyLedger DMO Object **LoyaltyProgramMemberId** field.
* The LoyaltyLedger DLO field **Points** maps to the LoyaltyLedger DMO Object **PointsNumber** field.
* The LoyaltyLedger DLO field **PromotionId** maps to the LoyaltyLedger DMO Object **PromotionId** field.
* The LoyaltyLedger DLO field **TransactionJournalId** maps to the LoyaltyLedger DMO Object **LoyaltyTransactionJournalId** field.
* The LoyaltyLedger DLO field **LoyaltyPgmCrcySubtype** maps to the LoyaltyLedger DMO Object **LoyaltyPgmCurrencySubtypeId** field.
* The LoyaltyLedger DLO field **CreatedById** maps to the LoyaltyLedger DMO Object **CreatedById** field.
* The LoyaltyLedger DLO field **EventType** maps to the LoyaltyLedger DMO Object **EventType** field.
* The LoyaltyLedger DLO field **Correlation** maps to the LoyaltyLedger DMO Object **CorrelationIdentifier** field.
* The LoyaltyLedger DLO field **AdditionalNotes** maps to the LoyaltyLedger DMO Object **LoyaltyLedgerNotesText** field.
