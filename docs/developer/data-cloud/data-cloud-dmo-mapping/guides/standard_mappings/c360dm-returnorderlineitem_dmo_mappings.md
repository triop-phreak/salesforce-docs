---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8235fad0595ef865c4eee00738cc9aadf33b7e655bed368ea5a4a0f6f65e61c2
title: ReturnOrderLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-returnorderlineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-returnorderlineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7de3e5fe9b5a663cbba68787f6fd39cd7b4d32b8bc9ede8dc318151bbbc5ff6f
products:
  - Data 360
---
# ReturnOrderLineItem DLO Mappings

The ReturnOrderLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ReturnOrderLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ReturnOrderLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ReturnOrderProduct DMO Object
The ReturnOrderLineItem DLO is mapped to the [ReturnOrderProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-returnorderproductdmo-dmo.md).


![Mapping diagram for ReturnOrderLineItem DLO to ReturnOrderProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ReturnOrderLineItem_to_ReturnOrderProductDmo_def_v3.svg '{"class": "image-lg"}')
* The ReturnOrderLineItem DLO field **Id** maps to the ReturnOrderProduct DMO Object **Id** field.
* The ReturnOrderLineItem DLO field **Product2Id** maps to the ReturnOrderProduct DMO Object **ProductId** field.
* The ReturnOrderLineItem DLO field **TotalPrice** maps to the ReturnOrderProduct DMO Object **TotalAmount** field.
* The ReturnOrderLineItem DLO field **QuantityUnitOfMeasure** maps to the ReturnOrderProduct DMO Object **ReturnedQuantityUom** field.
* The ReturnOrderLineItem DLO field **ReturnOrderLineItemNumber** maps to the ReturnOrderProduct DMO Object **ReturnOrderProductNumber** field.
* The ReturnOrderLineItem DLO field **TotalAmount** maps to the ReturnOrderProduct DMO Object **RepaymentAmount** field.
* The ReturnOrderLineItem DLO field **TotalLineTaxAmount** maps to the ReturnOrderProduct DMO Object **TotalProductTaxAmount** field.
* The ReturnOrderLineItem DLO field **ReasonForReturn** maps to the ReturnOrderProduct DMO Object **ReturnReasonCode** field.
* The ReturnOrderLineItem DLO field **DataSourceObject** maps to the ReturnOrderProduct DMO Object **DataSourceObjectId** field.
* The ReturnOrderLineItem DLO field **ReturnOrderId** maps to the ReturnOrderProduct DMO Object **ReturnOrderId** field.
* The ReturnOrderLineItem DLO field **QuantityReturned** maps to the ReturnOrderProduct DMO Object **ReturnedQuantityCount** field.
* The ReturnOrderLineItem DLO field **TotalAdjustmentTaxAmount** maps to the ReturnOrderProduct DMO Object **TotalProductAdjustTaxAmount** field.
* The ReturnOrderLineItem DLO field **DataSource** maps to the ReturnOrderProduct DMO Object **DataSourceId** field.
* The ReturnOrderLineItem DLO field **TotalLineAmount** maps to the ReturnOrderProduct DMO Object **TotalProductAmount** field.
* The ReturnOrderLineItem DLO field **TotalLineAmountWithTax** maps to the ReturnOrderProduct DMO Object **TotalProductAmtWithTax** field.
* The ReturnOrderLineItem DLO field **TotalAdjustmentAmount** maps to the ReturnOrderProduct DMO Object **TotalProductAdjustAmount** field.
* The ReturnOrderLineItem DLO field **TotalTaxAmount** maps to the ReturnOrderProduct DMO Object **TotalTaxAmount** field.
* The ReturnOrderLineItem DLO field **Description** maps to the ReturnOrderProduct DMO Object **Description** field.
* The ReturnOrderLineItem DLO field **TotalAdjustmentAmountWithTax** maps to the ReturnOrderProduct DMO Object **TotalProductAdjustAmtWithTax** field.
* The ReturnOrderLineItem DLO field **CreatedDate** maps to the ReturnOrderProduct DMO Object **CreatedDate** field.
