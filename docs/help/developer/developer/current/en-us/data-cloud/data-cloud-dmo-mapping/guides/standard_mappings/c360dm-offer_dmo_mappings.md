---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fabf0b03363290a6bf49b1683cc8afc5082f7d8e026986a7da690c1fc563f57
title: Offer DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-offer_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-offer_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7273dc89e5e2ed8e97bae3ccecbfee8a5640cc220e9e07a27a9847ef0bc34983
products:
  - Data 360
---
# Offer DLO Mappings

The Offer object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Offer](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Offer_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Offer DMO Object
The Offer DLO is mapped to the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-offerdmo-dmo.md).


![Mapping diagram for Offer DLO to Offer DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Offer_to_OfferDmo_def_v3.svg '{"class": "image-lg"}')
* The Offer DLO field **CreatedDate** maps to the Offer DMO Object **CreatedDate** field.
* The Offer DLO field **DataSourceObject** maps to the Offer DMO Object **DataSourceObjectId** field.
* The Offer DLO field **DataSource** maps to the Offer DMO Object **DataSourceId** field.
* The Offer DLO field **Description** maps to the Offer DMO Object **Description** field.
* The Offer DLO field **EndDateTime** maps to the Offer DMO Object **EndDateTime** field.
* The Offer DLO field **Id** maps to the Offer DMO Object **Id** field.
* The Offer DLO field **LastModifiedDate** maps to the Offer DMO Object **LastModifiedDate** field.
* The Offer DLO field **Name** maps to the Offer DMO Object **NameInterfaceField** field.
* The Offer DLO field **OfferCode** maps to the Offer DMO Object **OfferCodeText** field.
* The Offer DLO field **OfferConfiguration** maps to the Offer DMO Object **OfferConfigurationText** field.
* The Offer DLO field **PriorityNumber** maps to the Offer DMO Object **PriorityNumber** field.
* The Offer DLO field **PromotionId** maps to the Offer DMO Object **PromotionId** field.
* The Offer DLO field **StartDateTime** maps to the Offer DMO Object **StartDateTime** field.
* The Offer DLO field **Status** maps to the Offer DMO Object **Status** field.
* The Offer DLO field **SystemModstamp** maps to the Offer DMO Object **SystemModstamp** field.
* The Offer DLO field **UsageType** maps to the Offer DMO Object **UsageType** field.
* The Offer DLO field **CouponCodeId** maps to the Offer DMO Object **CouponId** field.
