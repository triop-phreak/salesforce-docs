---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fde56a00fa17144b9af7775781cb00dd4a4344457c5aacbc10634fddee89f7e
title: WorkOrderLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-workorderlineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-workorderlineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7da0135d2a28a28a66a7d2f900b79ed84d8e6523f07ff96a1f3eef3563ffc247
products:
  - Data 360
---
# WorkOrderLineItem DLO Mappings

The WorkOrderLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for WorkOrderLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WorkOrderLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WorkOrderItem DMO Object
The WorkOrderLineItem DLO is mapped to the [WorkOrderItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-workorderitemdmo-dmo.md).


![Mapping diagram for WorkOrderLineItem DLO to WorkOrderItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WorkOrderLineItem_to_WorkOrderItemDmo_def_v3.svg '{"class": "image-lg"}')
* The WorkOrderLineItem DLO field **AssetId** maps to the WorkOrderItem DMO Object **AssetId** field.
* The WorkOrderLineItem DLO field **AssetWarrantyId** maps to the WorkOrderItem DMO Object **AssetWarrantyTermId** field.
* The WorkOrderLineItem DLO field **CreatedById** maps to the WorkOrderItem DMO Object **CreatedById** field.
* The WorkOrderLineItem DLO field **CreatedDate** maps to the WorkOrderItem DMO Object **CreatedDate** field.
* The WorkOrderLineItem DLO field **DataSourceObject** maps to the WorkOrderItem DMO Object **DataSourceObjectId** field.
* The WorkOrderLineItem DLO field **DataSource** maps to the WorkOrderItem DMO Object **DataSourceId** field.
* The WorkOrderLineItem DLO field **Description** maps to the WorkOrderItem DMO Object **Description** field.
* The WorkOrderLineItem DLO field **Discount** maps to the WorkOrderItem DMO Object **DiscountPercent** field.
* The WorkOrderLineItem DLO field **DurationInMinutes** maps to the WorkOrderItem DMO Object **DurationInMinutes** field.
* The WorkOrderLineItem DLO field **Duration** maps to the WorkOrderItem DMO Object **DurationQuantity** field.
* The WorkOrderLineItem DLO field **DurationType** maps to the WorkOrderItem DMO Object **DurationUomid** field.
* The WorkOrderLineItem DLO field **EndDate** maps to the WorkOrderItem DMO Object **EndDateTime** field.
* The WorkOrderLineItem DLO field **GeocodeAccuracy** maps to the WorkOrderItem DMO Object **GeocodeAccuracy** field.
* The WorkOrderLineItem DLO field **Id** maps to the WorkOrderItem DMO Object **Id** field.
* The WorkOrderLineItem DLO field **IsClosed** maps to the WorkOrderItem DMO Object **IsClosed** field.
* The WorkOrderLineItem DLO field **IsGeneratedFromMaintenancePlan** maps to the WorkOrderItem DMO Object **IsGeneratedFromMaintenancePlan** field.
* The WorkOrderLineItem DLO field **LastModifiedById** maps to the WorkOrderItem DMO Object **LastModifiedById** field.
* The WorkOrderLineItem DLO field **LastModifiedDate** maps to the WorkOrderItem DMO Object **LastModifiedDate** field.
* The WorkOrderLineItem DLO field **LineItemNumber** maps to the WorkOrderItem DMO Object **WorkOrderLineItemNumber** field.
* The WorkOrderLineItem DLO field **ListPrice** maps to the WorkOrderItem DMO Object **ListPriceAmount** field.
* The WorkOrderLineItem DLO field **LocationId** maps to the WorkOrderItem DMO Object **LocationId** field.
* The WorkOrderLineItem DLO field **MinimumCrewSize** maps to the WorkOrderItem DMO Object **MinimumCrewSizeNumber** field.
* The WorkOrderLineItem DLO field **OrderId** maps to the WorkOrderItem DMO Object **SalesOrderId** field.
* The WorkOrderLineItem DLO field **ParentWorkOrderLineItemId** maps to the WorkOrderItem DMO Object **ParentWorkOrderItemId** field.
* The WorkOrderLineItem DLO field **ProcessType** maps to the WorkOrderItem DMO Object **ProcessType** field.
* The WorkOrderLineItem DLO field **PricebookEntryId** maps to the WorkOrderItem DMO Object **PricebookEntryId** field.
* The WorkOrderLineItem DLO field **Priority** maps to the WorkOrderItem DMO Object **WorkOrderItemPriority** field.
* The WorkOrderLineItem DLO field **Product2Id** maps to the WorkOrderItem DMO Object **ProductId** field.
* The WorkOrderLineItem DLO field **ProductServiceCampaignId** maps to the WorkOrderItem DMO Object **ProductServiceCampaignId** field.
* The WorkOrderLineItem DLO field **ProductServiceCampaignItemId** maps to the WorkOrderItem DMO Object **ProductServiceCampaignItemId** field.
* The WorkOrderLineItem DLO field **Quantity** maps to the WorkOrderItem DMO Object **Quantity** field.
* The WorkOrderLineItem DLO field **RecommendedCrewSize** maps to the WorkOrderItem DMO Object **RecommendedCrewSizeNumber** field.
* The WorkOrderLineItem DLO field **RootWorkOrderLineItemId** maps to the WorkOrderItem DMO Object **RootWorkOrderItemId** field.
* The WorkOrderLineItem DLO field **ServiceAppointmentCount** maps to the WorkOrderItem DMO Object **ServiceAppointmentCount** field.
* The WorkOrderLineItem DLO field **ServiceTerritoryId** maps to the WorkOrderItem DMO Object **ServiceTerritoryId** field.
* The WorkOrderLineItem DLO field **StartDate** maps to the WorkOrderItem DMO Object **StartDateTime** field.
* The WorkOrderLineItem DLO field **StatusCategory** maps to the WorkOrderItem DMO Object **WorkOrderStatusCategory** field.
* The WorkOrderLineItem DLO field **Status** maps to the WorkOrderItem DMO Object **WorkOrderStatus** field.
* The WorkOrderLineItem DLO field **Subject** maps to the WorkOrderItem DMO Object **SubjectText** field.
* The WorkOrderLineItem DLO field **Subtotal** maps to the WorkOrderItem DMO Object **SubTotalAmount** field.
* The WorkOrderLineItem DLO field **SuggestedMaintenanceDate** maps to the WorkOrderItem DMO Object **SuggestedMaintenanceDateTime** field.
* The WorkOrderLineItem DLO field **SystemModstamp** maps to the WorkOrderItem DMO Object **SystemModstamp** field.
* The WorkOrderLineItem DLO field **TotalPrice** maps to the WorkOrderItem DMO Object **TotalPriceAmount** field.
* The WorkOrderLineItem DLO field **UnitPrice** maps to the WorkOrderItem DMO Object **UnitPriceAmount** field.
* The WorkOrderLineItem DLO field **WorkOrderId** maps to the WorkOrderItem DMO Object **WorkOrderId** field.
* The WorkOrderLineItem DLO field **WorkTypeId** maps to the WorkOrderItem DMO Object **WorkTypeId** field.
