---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7463405ecb306b9b49e6f30a1db402a6e9f2aa6059f7d62ba79af670f9540d2e
title: PromotionPartyUsageDetail DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-promotionpartyusagedetail_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-promotionpartyusagedetail_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7558583ee10d71564d65de4f3cca4c581ae09a89f29a8554a9cd9e1c550f1465
products:
  - Data 360
---
# PromotionPartyUsageDetail DLO Mappings

The PromotionPartyUsageDetail object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PromotionPartyUsageDetail](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PromotionPartyUsageDetail_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PromotionPartyTransaction DMO Object
The PromotionPartyUsageDetail DLO is mapped to the [PromotionPartyTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-promotionpartytransactiondmo-dmo.md).


![Mapping diagram for PromotionPartyUsageDetail DLO to PromotionPartyTransaction DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PromotionPartyUsageDetail_to_PromotionPartyTransactionDmo_def_v3.svg '{"class": "image-lg"}')
* The PromotionPartyUsageDetail DLO field **CouponId** maps to the PromotionPartyTransaction DMO Object **CouponId** field.
* The PromotionPartyUsageDetail DLO field **DataSourceObject** maps to the PromotionPartyTransaction DMO Object **DataSourceObjectId** field.
* The PromotionPartyUsageDetail DLO field **DataSource** maps to the PromotionPartyTransaction DMO Object **DataSourceId** field.
* The PromotionPartyUsageDetail DLO field **DiscountAmount** maps to the PromotionPartyTransaction DMO Object **DiscountAmount** field.
* The PromotionPartyUsageDetail DLO field **Id** maps to the PromotionPartyTransaction DMO Object **Id** field.
* The PromotionPartyUsageDetail DLO field **PartyId** maps to the PromotionPartyTransaction DMO Object **RelatedPartyId** field.
* The PromotionPartyUsageDetail DLO field **PromotionId** maps to the PromotionPartyTransaction DMO Object **PromotionId** field.
* The PromotionPartyUsageDetail DLO field **TransactionJournalId** maps to the PromotionPartyTransaction DMO Object **LoyaltyTransactionJournalId** field.
* The PromotionPartyUsageDetail DLO field **OfferId** maps to the PromotionPartyTransaction DMO Object **OfferId** field.
* The PromotionPartyUsageDetail DLO field **CreatedById** maps to the PromotionPartyTransaction DMO Object **CreatedById** field.
