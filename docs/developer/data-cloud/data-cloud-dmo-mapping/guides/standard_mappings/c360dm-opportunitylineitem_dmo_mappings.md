---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ac5a41a85f4369cb46ba6ca27694da2dac81d08b28e9f7595b47493fe2d8859
title: OpportunityLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-opportunitylineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-opportunitylineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 074e17666e574ea866b672949c482ddc2c5d87abf3339789fe150dcfbec63608
products:
  - Data 360
---
# OpportunityLineItem DLO Mappings

The OpportunityLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OpportunityLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the OpportunityProduct DMO Object
The OpportunityLineItem DLO is mapped to the [OpportunityProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-opportunityproductdmo-dmo.md).


![Mapping diagram for OpportunityLineItem DLO to OpportunityProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityLineItem_to_OpportunityProductDmo_def_v3.svg '{"class": "image-lg"}')
* The OpportunityLineItem DLO field **CreatedById** maps to the OpportunityProduct DMO Object **CreatedById** field.
* The OpportunityLineItem DLO field **CreatedDate** maps to the OpportunityProduct DMO Object **CreatedDate** field.
* The OpportunityLineItem DLO field **Description** maps to the OpportunityProduct DMO Object **Description** field.
* The OpportunityLineItem DLO field **Id** maps to the OpportunityProduct DMO Object **Id** field.
* The OpportunityLineItem DLO field **LastModifiedById** maps to the OpportunityProduct DMO Object **LastModifiedById** field.
* The OpportunityLineItem DLO field **LastModifiedDate** maps to the OpportunityProduct DMO Object **LastModifiedDate** field.
* The OpportunityLineItem DLO field **LastReferencedDate** maps to the OpportunityProduct DMO Object **LastReferencedDate** field.
* The OpportunityLineItem DLO field **LastViewedDate** maps to the OpportunityProduct DMO Object **LastViewedDate** field.
* The OpportunityLineItem DLO field **ListPrice** maps to the OpportunityProduct DMO Object **ListPriceAmount** field.
* The OpportunityLineItem DLO field **Name** maps to the OpportunityProduct DMO Object **NameInterfaceField** field.
* The OpportunityLineItem DLO field **OpportunityId** maps to the OpportunityProduct DMO Object **OpportunityId** field.
* The OpportunityLineItem DLO field **PricebookEntryId** maps to the OpportunityProduct DMO Object **PricebookEntryId** field.
* The OpportunityLineItem DLO field **Product2Id** maps to the OpportunityProduct DMO Object **ProductId** field.
* The OpportunityLineItem DLO field **Quantity** maps to the OpportunityProduct DMO Object **ProductQuantity** field.
* The OpportunityLineItem DLO field **ServiceDate** maps to the OpportunityProduct DMO Object **ServiceDate** field.
* The OpportunityLineItem DLO field **SortOrder** maps to the OpportunityProduct DMO Object **SortOrderNumber** field.
* The OpportunityLineItem DLO field **SystemModstamp** maps to the OpportunityProduct DMO Object **SystemModstamp** field.
* The OpportunityLineItem DLO field **TotalPrice** maps to the OpportunityProduct DMO Object **TotalPriceAmount** field.
* The OpportunityLineItem DLO field **UnitPrice** maps to the OpportunityProduct DMO Object **UnitPriceAmount** field.

## Mappings to the Product DMO Object
The OpportunityLineItem DLO is mapped to the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-productdmo-dmo.md).


![Mapping diagram for OpportunityLineItem DLO to Product DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OpportunityLineItem_to_ProductDmo_def_v3.svg '{"class": "image-lg"}')
* The OpportunityLineItem DLO field **ProductCode** maps to the Product DMO Object **ProductCode** field.
