---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded37f8c1ea8e25419ce16831b5463cd04e1b8569953e4d5b45a772ed03e9b0d
title: Product Emissions Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productemissionsfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productemissionsfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7bdd6566f4743d77325089152f092a28086d7b5493d758eeb080b433b330af6
products:
  - Data 360
---
# Product Emissions Factor DMO

## Object Properties

**Object API Name:** `ssot__ProductEmissionsFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.
- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmssnFctrDataSourceTxt](#emssnfctrdatasourcetxt)
- [EmssnFctrDataSourceType](#emssnfctrdatasourcetype)
- [EmssnFctrUpdateYearCd](#emssnfctrupdateyearcd)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [KQ_SupplierId](#kq_supplierid)
- [Name](#name)
- [ProductId](#productid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [RegionCd](#regioncd)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)
- [SupplierId](#supplierid)
- [TotalEmissionsValueQty](#totalemissionsvalueqty)
- [UnitOfMeasureCd](#unitofmeasurecd)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmssnFctrDataSourceTxt

- **Field API Name:** `EmssnFctrDataSourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data and its description.

### EmssnFctrDataSourceType

- **Field API Name:** `EmssnFctrDataSourceType__c`
- **Data Type:** TEXT
- **Description:** The type of data source of the emissions factor reference data.

### EmssnFctrUpdateYearCd

- **Field API Name:** `EmssnFctrUpdateYearCd__c`
- **Data Type:** TEXT
- **Description:** The year in which this reference data for the emissions factor was most recently updated.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProductEmissionsFactor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product that the organization is purchasing from the associated supplier.

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### RegionCd

- **Field API Name:** `RegionCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the region within the country associated with this emissions factor.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the emissions factor record can be locked from dataset updates.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier that is associated with this energy use record. This is a relationship field.

### TotalEmissionsValueQty

- **Field API Name:** `TotalEmissionsValueQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of carbon emissions for each unit of measure.

### UnitOfMeasureCd

- **Field API Name:** `UnitOfMeasureCd__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the items that are purchased in this procurement item. For custom unit of measure, if the NamespacePrefix exists then this value is {NamespacePrefix}_custom_{DeveloperName of the SustainabilityUom object};
