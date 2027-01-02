---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 032bf4fcb8edd1cc3bc6e86e47d08360c67cb43cc2ed597a338515e9ba23c09c
title: PromotionPartyUsage DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-promotionpartyusage_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-promotionpartyusage_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fec66a43ab4f765bf2ac8feadabbd3e47b46836f4e1a98eed11a6291a798ce8b
products:
  - Data 360
---
# PromotionPartyUsage DLO Mappings

The PromotionPartyUsage object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PromotionPartyUsage](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PromotionPartyUsage_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyPromotionUsage DMO Object
The PromotionPartyUsage DLO is mapped to the [PartyPromotionUsage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partypromotionusagedmo-dmo.md).


![Mapping diagram for PromotionPartyUsage DLO to PartyPromotionUsage DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PromotionPartyUsage_to_PartyPromotionUsageDmo_def_v3.svg '{"class": "image-lg"}')
* The PromotionPartyUsage DLO field **DataSourceObject** maps to the PartyPromotionUsage DMO Object **DataSourceObjectId** field.
* The PromotionPartyUsage DLO field **DataSource** maps to the PartyPromotionUsage DMO Object **DataSourceId** field.
* The PromotionPartyUsage DLO field **EnrollmentEffectiveDateTime** maps to the PartyPromotionUsage DMO Object **EnrollmentDateTime** field.
* The PromotionPartyUsage DLO field **EnrollmentExpirationDateTime** maps to the PartyPromotionUsage DMO Object **EnrollmentExpirationDateTime** field.
* The PromotionPartyUsage DLO field **EnrollmentOfferId** maps to the PartyPromotionUsage DMO Object **EnrollmentOfferId** field.
* The PromotionPartyUsage DLO field **Id** maps to the PartyPromotionUsage DMO Object **Id** field.
* The PromotionPartyUsage DLO field **IsPartyEnrolled_boolean** maps to the PartyPromotionUsage DMO Object **IsPartyEnrolledIndicator** field.
* The PromotionPartyUsage DLO field **IssuedVoucherCount** maps to the PartyPromotionUsage DMO Object **IssuedVoucherCount** field.
* The PromotionPartyUsage DLO field **OrderCount** maps to the PartyPromotionUsage DMO Object **OrderCount** field.
* The PromotionPartyUsage DLO field **PartyId** maps to the PartyPromotionUsage DMO Object **RelatedPartyId** field.
* The PromotionPartyUsage DLO field **PointsCredited** maps to the PartyPromotionUsage DMO Object **PointsCreditedNumber** field.
* The PromotionPartyUsage DLO field **PromotionId** maps to the PartyPromotionUsage DMO Object **PromotionId** field.
