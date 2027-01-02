---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb127912e5f43d987cee9f6cbbf157b1fa325bb4130243f2513fa58b14402c57
title: Mng Event Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3045f467f85b9e7a40c9617f141e972c4e57aaf43e6b20d7a1e9e4fab51defea
products:
  - Data 360
---
# Mng Event Product DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MngEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **ProductReferenceId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductReferenceId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MngEventId](#kq_mngeventid)
- [KQ_ProductReferenceId](#kq_productreferenceid)
- [MngEventId](#mngeventid)
- [ProductReferenceId](#productreferenceid)
- [ProductReferenceObject](#productreferenceobject)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the managed event product.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MngEventId

- **Field API Name:** `KQ_MngEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MngEventId

### KQ_ProductReferenceId

- **Field API Name:** `KQ_ProductReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductReferenceId

### MngEventId

- **Field API Name:** `MngEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event for which the associated product is a focus area.

### ProductReferenceId

- **Field API Name:** `ProductReferenceId__c`
- **Data Type:** TEXT
- **Description:** The product that's associated with the managed event.

### ProductReferenceObject

- **Field API Name:** `ProductReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Then product object name associated with the managed event.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The Identifier of the record in the external system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that generated the record.
