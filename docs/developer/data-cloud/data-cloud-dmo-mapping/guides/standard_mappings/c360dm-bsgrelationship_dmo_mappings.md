---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 784257bbe344cf61c113eb281fe8a627320b570c46704002556ebf87a252d1b1
title: BsgRelationship DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-bsgrelationship_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-bsgrelationship_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89cc97e2021f8c28568d07379ecac4cc25b2c6c7234226fd0c49956dfaa538fb
products:
  - Data 360
---
# BsgRelationship DLO Mappings

The BsgRelationship object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for BsgRelationship](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BsgRelationship_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the BillingScheduleGroupRelationship DMO Object
The BsgRelationship DLO is mapped to the [BillingScheduleGroupRelationship DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-billingschedulegrouprelationshipdmo-dmo.md).


![Mapping diagram for BsgRelationship DLO to BillingScheduleGroupRelationship DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BsgRelationship_to_BillingScheduleGroupRelationshipDmo_def_v3.svg '{"class": "image-lg"}')
* The BsgRelationship DLO field **AssociatedBsgId** maps to the BillingScheduleGroupRelationship DMO Object **PrimaryBillSchdGrpId** field.
* The BsgRelationship DLO field **AssociatedBsgPricing** maps to the BillingScheduleGroupRelationship DMO Object **AssociatedBillSchdGrpPricingType** field.
* The BsgRelationship DLO field **AssociatedBsgRole** maps to the BillingScheduleGroupRelationship DMO Object **AssociatedBillSchdGrpRole** field.
* The BsgRelationship DLO field **DataSource** maps to the BillingScheduleGroupRelationship DMO Object **DataSourceId** field.
* The BsgRelationship DLO field **DataSourceObject** maps to the BillingScheduleGroupRelationship DMO Object **DataSourceObjectId** field.
* The BsgRelationship DLO field **Id** maps to the BillingScheduleGroupRelationship DMO Object **Id** field.
* The BsgRelationship DLO field **MainBsgId** maps to the BillingScheduleGroupRelationship DMO Object **AssociatedBillSchdGrpId** field.
* The BsgRelationship DLO field **MainBsgRole** maps to the BillingScheduleGroupRelationship DMO Object **PrimaryBillSchdGrpRole** field.
* The BsgRelationship DLO field **Name** maps to the BillingScheduleGroupRelationship DMO Object **NameInterfaceField** field.
* The BsgRelationship DLO field **ProductRelationshipTypeId** maps to the BillingScheduleGroupRelationship DMO Object **ProductRelationshipType** field.
