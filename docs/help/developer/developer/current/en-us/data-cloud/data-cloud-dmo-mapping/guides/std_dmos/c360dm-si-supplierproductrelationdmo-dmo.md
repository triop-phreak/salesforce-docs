---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b1652bb7d1192691901862edf278f5c1fa50755f4fb98f5c1993972ec4c750e
title: Supplier Product Relation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-supplierproductrelationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductrelationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 388d7a72a8da34eca1ef2ccefc00ebb8c7758f96ed17b562148e06bba3b0bdbc
products:
  - Data 360
---
# Supplier Product Relation DMO

A directed relationship between two supplier products, such as a substitute, an alternate source, or a bill-of-materials parent-to-child (sub-component) link.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SupplierProductRelation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupplierProductId** has a FOREIGNKEY relationship with the [Supplier Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.md) `Id` field.
- **RelatedSupplierProductId** has a FOREIGNKEY relationship with the [Supplier Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [Quantity](#quantity)
- [RelatedSupplierProductId](#relatedsupplierproductid)
- [RelationshipType](#relationshiptype)
- [StartDate](#startdate)
- [SupplierProductId](#supplierproductid)
- [SupplierProductRelationName](#supplierproductrelationname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this supplier product relationship is no longer effective.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the supplier product relation record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this supplier product relationship is currently active.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of units of the related supplier product required per unit of the parent supplier product.

### RelatedSupplierProductId

- **Field API Name:** `RelatedSupplierProductId__c`
- **Data Type:** TEXT
- **Description:** The related supplier product that is a component of the parent supplier product.

### RelationshipType

- **Field API Name:** `RelationshipType__c`
- **Data Type:** TEXT
- **Description:** The type of relationship between the parent and related supplier products, such as primary or substitute.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this supplier product relationship becomes effective.

### SupplierProductId

- **Field API Name:** `SupplierProductId__c`
- **Data Type:** TEXT
- **Description:** The parent supplier product in this relationship.

### SupplierProductRelationName

- **Field API Name:** `SupplierProductRelationName__c`
- **Data Type:** TEXT
- **Description:** Auto-generated unique identifier for this supplier product relation record.
