---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c321398f7b1782f9e841470bd310c6e8ac469c68f9b8e9e518ef6f0a38a1f01c
title: Coupon DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-coupon_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-coupon_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6681d1297700ab333e4474156cb5b11a5cee9418a3c17c90e923b4cbb025f48b
products:
  - Data 360
---
# Coupon DLO Mappings

The Coupon object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Coupon](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Coupon_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Coupon DMO Object
The Coupon DLO is mapped to the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-coupondmo-dmo.md).


![Mapping diagram for Coupon DLO to Coupon DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Coupon_to_CouponDmo_def_v3.svg '{"class": "image-lg"}')
* The Coupon DLO field **DataSourceObject** maps to the Coupon DMO Object **DataSourceObjectId** field.
* The Coupon DLO field **PromotionId** maps to the Coupon DMO Object **PromotionId** field.
* The Coupon DLO field **Id** maps to the Coupon DMO Object **Id** field.
* The Coupon DLO field **CouponCode** maps to the Coupon DMO Object **CouponCode** field.
* The Coupon DLO field **Name** maps to the Coupon DMO Object **ScanCode** field.
* The Coupon DLO field **Status** maps to the Coupon DMO Object **CouponStatus** field.
* The Coupon DLO field **DataSource** maps to the Coupon DMO Object **DataSourceId** field.
* The Coupon DLO field **Type** maps to the Coupon DMO Object **Type** field.

## Mappings to the CouponDefinition DMO Object
The Coupon DLO is mapped to the [CouponDefinition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-coupondefinitiondmo-dmo.md).


![Mapping diagram for Coupon DLO to CouponDefinition DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Coupon_to_CouponDefinitionDmo_def_v3.svg '{"class": "image-lg"}')
* The Coupon DLO field **DataSource** maps to the CouponDefinition DMO Object **DataSourceId** field.
* The Coupon DLO field **DataSourceObject** maps to the CouponDefinition DMO Object **DataSourceObjectId** field.
* The Coupon DLO field **Id** maps to the CouponDefinition DMO Object **Id** field.
* The Coupon DLO field **StartDateTime** maps to the CouponDefinition DMO Object **ValidFromDateTime** field.
* The Coupon DLO field **EndDateTime** maps to the CouponDefinition DMO Object **ValidToDateTime** field.
* The Coupon DLO field **RedemptionLimitAllBuyers** maps to the CouponDefinition DMO Object **MaxRedmPerCodeCount** field.
* The Coupon DLO field **RedemptionLimitPerBuyer** maps to the CouponDefinition DMO Object **MaxRedmPerCustCount** field.
* The Coupon DLO field **Type** maps to the CouponDefinition DMO Object **Type** field.
* The Coupon DLO field **CouponListName** maps to the CouponDefinition DMO Object **CouponListName** field.
* The Coupon DLO field **BusinessUnitId** maps to the CouponDefinition DMO Object **BusinessUnitIdentifier** field.
* The Coupon DLO field **Value** maps to the CouponDefinition DMO Object **Value** field.
* The Coupon DLO field **IsNewCodePerAssignment_boolean** maps to the CouponDefinition DMO Object **IsNewCodePerAssignment** field.
