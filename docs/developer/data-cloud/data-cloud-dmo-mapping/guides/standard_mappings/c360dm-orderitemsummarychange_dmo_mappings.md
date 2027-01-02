---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42adbd7927dbbd13fcc49372a648981b6a8ad1e063fc033d89546dbfe71c0e35
title: OrderItemSummaryChange DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-orderitemsummarychange_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-orderitemsummarychange_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce3e58d2f80b4b256ad624efe72599555abf31cfe71aa6edd957fa586cb4a504
products:
  - Data 360
---
# OrderItemSummaryChange DLO Mappings

The OrderItemSummaryChange object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for OrderItemSummaryChange](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemSummaryChange_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesOrderChangeLog DMO Object
The OrderItemSummaryChange DLO is mapped to the [SalesOrderChangeLog DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderchangelogdmo-dmo.md).


![Mapping diagram for OrderItemSummaryChange DLO to SalesOrderChangeLog DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/OrderItemSummaryChange_to_SalesOrderChangeLogDmo_def_v3.svg '{"class": "image-lg"}')
* The OrderItemSummaryChange DLO field **DataSource** maps to the SalesOrderChangeLog DMO Object **DataSourceId** field.
* The OrderItemSummaryChange DLO field **OrderItemSummaryId** maps to the SalesOrderChangeLog DMO Object **RelatedSalesOrderProductId** field.
* The OrderItemSummaryChange DLO field **OrderItemSummaryChangeNumber** maps to the SalesOrderChangeLog DMO Object **NameInterfaceField** field.
* The OrderItemSummaryChange DLO field **OrderSummaryId** maps to the SalesOrderChangeLog DMO Object **RelatedSalesOrderId** field.
* The OrderItemSummaryChange DLO field **DataSourceObject** maps to the SalesOrderChangeLog DMO Object **DataSourceObjectId** field.
* The OrderItemSummaryChange DLO field **ChangeOrderItemId** maps to the SalesOrderChangeLog DMO Object **ChangeSalesOrderProductId** field.
* The OrderItemSummaryChange DLO field **Id** maps to the SalesOrderChangeLog DMO Object **Id** field.
* The OrderItemSummaryChange DLO field **SystemModstamp** maps to the SalesOrderChangeLog DMO Object **LastModifiedDate** field.
* The OrderItemSummaryChange DLO field **CreatedDate** maps to the SalesOrderChangeLog DMO Object **CreatedDate** field.
