---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 481e53ea769baeb0f22de938322452056ff7dd5e2e62694b6d76e964ef844992
title: ProductDisbursement DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productdisbursement_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productdisbursement_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197871eca9b7b15ff14fa2ae8728393d7a76062ae057e0496a618519444870ba
products:
  - Data 360
---
# ProductDisbursement DLO Mappings

The ProductDisbursement object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductDisbursement](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductDisbursement_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InventoryProductDisbursement DMO Object
The ProductDisbursement DLO is mapped to the [InventoryProductDisbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-inventoryproductdisbursementdmo-dmo.md).


![Mapping diagram for ProductDisbursement DLO to InventoryProductDisbursement DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductDisbursement_to_InventoryProductDisbursementDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductDisbursement DLO field **Comments** maps to the InventoryProductDisbursement DMO Object **CommentsText** field.
* The ProductDisbursement DLO field **DataSource** maps to the InventoryProductDisbursement DMO Object **DataSourceId** field.
* The ProductDisbursement DLO field **DataSourceObject** maps to the InventoryProductDisbursement DMO Object **DataSourceObjectId** field.
* The ProductDisbursement DLO field **Description** maps to the InventoryProductDisbursement DMO Object **Description** field.
* The ProductDisbursement DLO field **DisbursementDate** maps to the InventoryProductDisbursement DMO Object **DisbursementDateTime** field.
* The ProductDisbursement DLO field **DisbursementToAccountId** maps to the InventoryProductDisbursement DMO Object **DisbursementTargetAccountId** field.
* The ProductDisbursement DLO field **Id** maps to the InventoryProductDisbursement DMO Object **Id** field.
* The ProductDisbursement DLO field **InventoryOperationId** maps to the InventoryProductDisbursement DMO Object **InventoryOperationId** field.
* The ProductDisbursement DLO field **Is_Disbursed** maps to the InventoryProductDisbursement DMO Object **IsDisbursed** field.
* The ProductDisbursement DLO field **Is_Product_Serialized** maps to the InventoryProductDisbursement DMO Object **IsProductSerialized** field.
* The ProductDisbursement DLO field **OpportunityId** maps to the InventoryProductDisbursement DMO Object **OpportunityId** field.
* The ProductDisbursement DLO field **ProductItemId** maps to the InventoryProductDisbursement DMO Object **LocationProductInventoryId** field.
* The ProductDisbursement DLO field **ProductionBatchNumber** maps to the InventoryProductDisbursement DMO Object **ProductionBatchId** field.
* The ProductDisbursement DLO field **QuantityDisbursed** maps to the InventoryProductDisbursement DMO Object **DisbursedQuantity** field.
* The ProductDisbursement DLO field **QuantityRequested** maps to the InventoryProductDisbursement DMO Object **RequestedQuantity** field.
* The ProductDisbursement DLO field **QuantityUnitOfMeasure** maps to the InventoryProductDisbursement DMO Object **QuantityUnitOfMeasureId** field.
* The ProductDisbursement DLO field **Status** maps to the InventoryProductDisbursement DMO Object **Status** field.
* The ProductDisbursement DLO field **ViolationMessage** maps to the InventoryProductDisbursement DMO Object **ViolationMessageText** field.
* The ProductDisbursement DLO field **ViolationType** maps to the InventoryProductDisbursement DMO Object **ViolationType** field.
* The ProductDisbursement DLO field **VisitId** maps to the InventoryProductDisbursement DMO Object **VisitId** field.
* The ProductDisbursement DLO field **WarningMessage** maps to the InventoryProductDisbursement DMO Object **WarningMessageText** field.
* The ProductDisbursement DLO field **WarningType** maps to the InventoryProductDisbursement DMO Object **WarningType** field.
