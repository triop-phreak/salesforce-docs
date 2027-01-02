---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a70dcf666349f8e7e3d49ae3911b59ca52254d96eb214ad092ec8b7a2793592
title: Production Batch DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productionbatchdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productionbatchdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c9981a33929a98545934f2ed2e786cc411dfb663ca650359116b8bc32807559
products:
  - Data 360
---
# Production Batch DMO

Represents the batch of homogeneous products manufactured in the same production line.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProductionBatch_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **CreationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ManufacturingLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [BatchCreatedDateTime](#batchcreateddatetime)
- [BusinessTaxIdentifier](#businesstaxidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreationLocationId](#creationlocationid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpirationDateTime](#expirationdatetime)
- [Id](#id)
- [InitialQuantity](#initialquantity)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_CreationLocationId](#kq_creationlocationid)
- [KQ_Id](#kq_id)
- [KQ_ManufacturingLocationId](#kq_manufacturinglocationid)
- [KQ_ProductId](#kq_productid)
- [ManufacturedDateTime](#manufactureddatetime)
- [ManufacturingLocationId](#manufacturinglocationid)
- [OriginType](#origintype)
- [ProductId](#productid)
- [ProductionBatchName](#productionbatchname)
- [QuantityUnitOfMeasure](#quantityunitofmeasure)
- [UniqueIdentificationNumber](#uniqueidentificationnumber)

### BatchCreatedDateTime

- **Field API Name:** `BatchCreatedDateTime__c`
- **Data Type:** TEXT
- **Description:** The date and time when the production batch is created.

### BusinessTaxIdentifier

- **Field API Name:** `BusinessTaxIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID issued to the business by the taxation authority.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreationLocationId

- **Field API Name:** `CreationLocationId__c`
- **Data Type:** TEXT
- **Description:** The location where the batch is created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the production batch.

### ExpirationDateTime

- **Field API Name:** `ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the batch expires and is no longer usable.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InitialQuantity

- **Field API Name:** `InitialQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The initial quantity of products in the production batch.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the production batch is active (true) or not (false).

### KQ_CreationLocationId

- **Field API Name:** `KQ_CreationLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreationLocationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManufacturingLocationId

- **Field API Name:** `KQ_ManufacturingLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManufacturingLocationId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### ManufacturedDateTime

- **Field API Name:** `ManufacturedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The manufactured date and time for the production batch.

### ManufacturingLocationId

- **Field API Name:** `ManufacturingLocationId__c`
- **Data Type:** TEXT
- **Description:** The manufacturing location of the production batch.

### OriginType

- **Field API Name:** `OriginType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of origin of the batch.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product associated with the production batch.

### ProductionBatchName

- **Field API Name:** `ProductionBatchName__c`
- **Data Type:** TEXT
- **Description:** The name of the Production Batch record.

### QuantityUnitOfMeasure

- **Field API Name:** `QuantityUnitOfMeasure__c`
- **Data Type:** TEXT
- **Description:** Specifies the unit of measure for the products of the production batch.

### UniqueIdentificationNumber

- **Field API Name:** `UniqueIdentificationNumber__c`
- **Data Type:** TEXT
- **Description:** The unique identification number of the production batch. This field is unique within your organization.
