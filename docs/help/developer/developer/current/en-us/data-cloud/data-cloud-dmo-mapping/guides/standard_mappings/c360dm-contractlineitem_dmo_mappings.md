---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f160725fa85a3cc8d9033370dd8358ca2440b0e2f3cdab995c633cd9d8706362
title: ContractLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-contractlineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contractlineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a452bbabbf1b6d9b8feff99cb031ffa28cd64f50e38a7fa408d587c627b0628
products:
  - Data 360
---
# ContractLineItem DLO Mappings

The ContractLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ContractLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContractLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContractLine DMO Object
The ContractLineItem DLO is mapped to the [ContractLine DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contractlinedmo-dmo.md).


![Mapping diagram for ContractLineItem DLO to ContractLine DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContractLineItem_to_ContractLineDmo_def_v3.svg '{"class": "image-lg"}')
* The ContractLineItem DLO field **Description** maps to the ContractLine DMO Object **Description** field.
* The ContractLineItem DLO field **ParentContractLineItemId** maps to the ContractLine DMO Object **ParentContractLineId** field.
* The ContractLineItem DLO field **CreatedById** maps to the ContractLine DMO Object **CreatedById** field.
* The ContractLineItem DLO field **Quantity** maps to the ContractLine DMO Object **ProductQuantity** field.
* The ContractLineItem DLO field **DataSourceObject** maps to the ContractLine DMO Object **DataSourceObjectId** field.
* The ContractLineItem DLO field **Subtotal** maps to the ContractLine DMO Object **SubtotalAmount** field.
* The ContractLineItem DLO field **EndDate** maps to the ContractLine DMO Object **EndDateTime** field.
* The ContractLineItem DLO field **UnitPrice** maps to the ContractLine DMO Object **UnitPriceAmount** field.
* The ContractLineItem DLO field **CreatedDate** maps to the ContractLine DMO Object **CreatedDate** field.
* The ContractLineItem DLO field **TotalPrice** maps to the ContractLine DMO Object **TotalPriceAmount** field.
* The ContractLineItem DLO field **Product2Id** maps to the ContractLine DMO Object **ProductId** field.
* The ContractLineItem DLO field **StartDate** maps to the ContractLine DMO Object **StartDateTime** field.
* The ContractLineItem DLO field **Status** maps to the ContractLine DMO Object **ContractLineStatus** field.
* The ContractLineItem DLO field **SystemModstamp** maps to the ContractLine DMO Object **SystemModstamp** field.
* The ContractLineItem DLO field **LastModifiedDate** maps to the ContractLine DMO Object **LastModifiedDate** field.
* The ContractLineItem DLO field **Discount** maps to the ContractLine DMO Object **DiscountPercent** field.
* The ContractLineItem DLO field **Id** maps to the ContractLine DMO Object **Id** field.
* The ContractLineItem DLO field **ServiceContractId** maps to the ContractLine DMO Object **ContractId** field.
* The ContractLineItem DLO field **ListPrice** maps to the ContractLine DMO Object **ProductPriceAmount** field.
* The ContractLineItem DLO field **RootContractLineItemId** maps to the ContractLine DMO Object **RootContractLineId** field.
* The ContractLineItem DLO field **DataSource** maps to the ContractLine DMO Object **DataSourceId** field.
* The ContractLineItem DLO field **AssetId** maps to the ContractLine DMO Object **AssetId** field.
* The ContractLineItem DLO field **LineItemNumber** maps to the ContractLine DMO Object **LineItemNumber** field.
* The ContractLineItem DLO field **PricebookEntryId** maps to the ContractLine DMO Object **PriceBookEntryId** field.
* The ContractLineItem DLO field **LastModifiedById** maps to the ContractLine DMO Object **LastModifiedById** field.
* The ContractLineItem DLO field **LocationId** maps to the ContractLine DMO Object **LocationId** field.
