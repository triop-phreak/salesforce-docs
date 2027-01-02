---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af8966e403a84c814d569956d3b9c433e724603b9502574a5370a09e0ef8af20
title: Inventory Product Disbursement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inventoryproductdisbursementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryproductdisbursementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8dd8f592f7100c014690b4981ac178ae4e69f505f57499381bb2ad2f92385bd
products:
  - Data 360
---
# Inventory Product Disbursement DMO

## Object Properties

**Object API Name:** `ssot__InventoryProductDisbursement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VisitId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **QuantityUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **LocationProductInventoryId** has a FOREIGNKEY relationship with the [Location Product Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationproductinventorydmo-dmo.md) `Id` field.
- **DisbursementTargetAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisbursedQuantity](#disbursedquantity)
- [DisbursementDateTime](#disbursementdatetime)
- [DisbursementTargetAccountId](#disbursementtargetaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InventoryOperationId](#inventoryoperationid)
- [IsDisbursed](#isdisbursed)
- [IsProductSerialized](#isproductserialized)
- [KQ_DisbursementTargetAccountId](#kq_disbursementtargetaccountid)
- [KQ_Id](#kq_id)
- [KQ_LocationProductInventoryId](#kq_locationproductinventoryid)
- [KQ_OpportunityId](#kq_opportunityid)
- [KQ_QuantityUnitOfMeasureId](#kq_quantityunitofmeasureid)
- [KQ_VisitId](#kq_visitid)
- [LocationProductInventoryId](#locationproductinventoryid)
- [OpportunityId](#opportunityid)
- [ProductionBatchId](#productionbatchid)
- [QuantityUnitOfMeasureId](#quantityunitofmeasureid)
- [RequestedQuantity](#requestedquantity)
- [Status](#status)
- [ViolationMessageText](#violationmessagetext)
- [ViolationType](#violationtype)
- [VisitId](#visitid)
- [WarningMessageText](#warningmessagetext)
- [WarningType](#warningtype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** The comments for the product disbursement.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the products disbursed.

### DisbursedQuantity

- **Field API Name:** `ssot__DisbursedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of products that are disbursed.

### DisbursementDateTime

- **Field API Name:** `ssot__DisbursementDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the product disbursement.

### DisbursementTargetAccountId

- **Field API Name:** `ssot__DisbursementTargetAccountId__c`
- **Data Type:** TEXT
- **Description:** The destination account associated with the product disbursed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InventoryProductDisbursement record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InventoryOperationId

- **Field API Name:** `ssot__InventoryOperationId__c`
- **Data Type:** TEXT
- **Description:** The inventory operation associated with the product disbursement.

### IsDisbursed

- **Field API Name:** `ssot__IsDisbursed__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the product is disbursed (true) or not (false).

### IsProductSerialized

- **Field API Name:** `ssot__IsProductSerialized__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the product disbursed is serialized (true) or not (false).

### KQ_DisbursementTargetAccountId

- **Field API Name:** `KQ_DisbursementTargetAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisbursementTargetAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationProductInventoryId

- **Field API Name:** `KQ_LocationProductInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationProductInventoryId

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### KQ_QuantityUnitOfMeasureId

- **Field API Name:** `KQ_QuantityUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuantityUnitOfMeasureId

### KQ_VisitId

- **Field API Name:** `KQ_VisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitId

### LocationProductInventoryId

- **Field API Name:** `ssot__LocationProductInventoryId__c`
- **Data Type:** TEXT
- **Description:** The product item at a particular location to be disbursed.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The opportunity associated with the product disbursement.

### ProductionBatchId

- **Field API Name:** `ssot__ProductionBatchId__c`
- **Data Type:** TEXT
- **Description:** The production batch of the products disbursed.

### QuantityUnitOfMeasureId

- **Field API Name:** `ssot__QuantityUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit used to measure the quantity of products disbursed.

### RequestedQuantity

- **Field API Name:** `ssot__RequestedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of products requested to be disbursed.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the product disbursement.

### ViolationMessageText

- **Field API Name:** `ssot__ViolationMessageText__c`
- **Data Type:** TEXT
- **Description:** The violation message for product disbursement.

### ViolationType

- **Field API Name:** `ssot__ViolationType__c`
- **Data Type:** TEXT
- **Description:** The type of violation that happens during the product disbursement.

### VisitId

- **Field API Name:** `ssot__VisitId__c`
- **Data Type:** TEXT
- **Description:** The visit associated with the product disbursement.

### WarningMessageText

- **Field API Name:** `ssot__WarningMessageText__c`
- **Data Type:** TEXT
- **Description:** The warning message for product disbursement.

### WarningType

- **Field API Name:** `ssot__WarningType__c`
- **Data Type:** TEXT
- **Description:** The type of warning displayed during the product disbursement.
