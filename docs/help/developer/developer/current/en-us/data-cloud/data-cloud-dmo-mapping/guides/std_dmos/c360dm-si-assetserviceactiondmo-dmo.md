---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d1064da506bec6044802fe529c7953907b81bc265b68141e3f130adcbe96fe0
title: Asset Service Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetserviceactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetserviceactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ece8a1e664f499d95a886f2d6e9957f546f1a3cf733a7426cf8ef9fce57ff16
products:
  - Data 360
---
# Asset Service Action DMO

## Object Properties

**Object API Name:** `ssot__AssetServiceAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ExpectedLifetimeUsageUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ExpectedLifespanUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **TotalUsageUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Work Order Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderitemdmo-dmo.md) `Id` field.
- **Address** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ParentAssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [Address](#address)
- [AssetId](#assetid)
- [AssetServiceStatus](#assetservicestatus)
- [AssetServiceType](#assetservicetype)
- [AssetServiceTypeIdentifier](#assetservicetypeidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpectedLifespanNumber](#expectedlifespannumber)
- [ExpectedLifespanUOMId](#expectedlifespanuomid)
- [ExpectedLifetimeUsageNumber](#expectedlifetimeusagenumber)
- [ExpectedLifetimeUsageUOMId](#expectedlifetimeusageuomid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InstallDateTime](#installdatetime)
- [InternalOrganizationId](#internalorganizationid)
- [IsGeneratedFromMaintenancePlan](#isgeneratedfrommaintenanceplan)
- [KQ_Address](#kq_address)
- [KQ_AssetId](#kq_assetid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_ExpectedLifespanUOMId](#kq_expectedlifespanuomid)
- [KQ_ExpectedLifetimeUsageUOMId](#kq_expectedlifetimeusageuomid)
- [KQ_Id](#kq_id)
- [KQ_ParentAssetId](#kq_parentassetid)
- [KQ_ProductId](#kq_productid)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [KQ_TotalUsageUnitOfMeasureId](#kq_totalusageunitofmeasureid)
- [ParentAssetId](#parentassetid)
- [ProductCodeText](#productcodetext)
- [ProductFamilyName](#productfamilyname)
- [ProductId](#productid)
- [ProductStockKeepingUnit](#productstockkeepingunit)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [ServiceEndDateTime](#serviceenddatetime)
- [ServiceStartDateTime](#servicestartdatetime)
- [TotalUsageQuantity](#totalusagequantity)
- [TotalUsageUnitOfMeasureId](#totalusageunitofmeasureid)

### Address

- **Field API Name:** `ssot__Address__c`
- **Data Type:** TEXT
- **Description:** Asset Address.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated asset.

### AssetServiceStatus

- **Field API Name:** `ssot__AssetServiceStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the asset service. For example, NEW, IN_PROGRESS, ON_HOLD,  COMPLETED, CLOSED, NONE, CANNOT_COMPLETE, CANCELED.

### AssetServiceType

- **Field API Name:** `ssot__AssetServiceType__c`
- **Data Type:** TEXT
- **Description:** The type of the asset service. For example,   - consumer good company : Cooler not cooling, Reader not functioning properly  - medical device company: Unresponsive application, Unusual system noises, Poor image quality.

### AssetServiceTypeIdentifier

- **Field API Name:** `ssot__AssetServiceTypeIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the Asset Service Type Identifier to store the ID value.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpectedLifespanNumber

- **Field API Name:** `ssot__ExpectedLifespanNumber__c`
- **Data Type:** DOUBLE
- **Description:** How many units of the Expected Lifespan UOM the product is expected to achieve.

### ExpectedLifespanUOMId

- **Field API Name:** `ssot__ExpectedLifespanUOMId__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the expected length of product life. For example,, Month or Year.

### ExpectedLifetimeUsageNumber

- **Field API Name:** `ssot__ExpectedLifetimeUsageNumber__c`
- **Data Type:** DOUBLE
- **Description:** How many units of the Expected Lifetime Usage UOM the product is expected to achieve.

### ExpectedLifetimeUsageUOMId

- **Field API Name:** `ssot__ExpectedLifetimeUsageUOMId__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the expected lifetime usage of product. For example, Miles, kilometers, days or hour.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** The corresponding record Id from an external data source system.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** Corresponding record Id from external data source system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetServiceAction record. Maximum size is 15 characters.

### InstallDateTime

- **Field API Name:** `ssot__InstallDateTime__c`
- **Data Type:** DATETIME
- **Description:** Install Date Time.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGeneratedFromMaintenancePlan

- **Field API Name:** `ssot__IsGeneratedFromMaintenancePlan__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the action was generated from maintenance plan.

### KQ_Address

- **Field API Name:** `KQ_Address__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Address

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_ExpectedLifespanUOMId

- **Field API Name:** `KQ_ExpectedLifespanUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpectedLifespanUOMId

### KQ_ExpectedLifetimeUsageUOMId

- **Field API Name:** `KQ_ExpectedLifetimeUsageUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpectedLifetimeUsageUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentAssetId

- **Field API Name:** `KQ_ParentAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentAssetId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### KQ_TotalUsageUnitOfMeasureId

- **Field API Name:** `KQ_TotalUsageUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TotalUsageUnitOfMeasureId

### ParentAssetId

- **Field API Name:** `ssot__ParentAssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated parent asset.

### ProductCodeText

- **Field API Name:** `ssot__ProductCodeText__c`
- **Data Type:** TEXT
- **Description:** The text content for the product code of the asset service action. Maximum size is 255 characters.

### ProductFamilyName

- **Field API Name:** `ssot__ProductFamilyName__c`
- **Data Type:** TEXT
- **Description:** The name of the product family for the asset service action. Maximum size is 255 characters.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated product.

### ProductStockKeepingUnit

- **Field API Name:** `ssot__ProductStockKeepingUnit__c`
- **Data Type:** TEXT
- **Description:** Product Stock Keeping Unit.

### RelatedRecordId

- **Field API Name:** `ssot__RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related record which stores the service action data. It is a Work Order, WorkOrderItem or Case.

### RelatedRecordObject

- **Field API Name:** `ssot__RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** Name of the related object. For example, Work Order, Work Order Item, Case.

### ServiceEndDateTime

- **Field API Name:** `ssot__ServiceEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Service End Date Time.

### ServiceStartDateTime

- **Field API Name:** `ssot__ServiceStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Service Start Date Time.

### TotalUsageQuantity

- **Field API Name:** `ssot__TotalUsageQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Total Usage of the Asset.

### TotalUsageUnitOfMeasureId

- **Field API Name:** `ssot__TotalUsageUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the Total Usage of the Asset.
