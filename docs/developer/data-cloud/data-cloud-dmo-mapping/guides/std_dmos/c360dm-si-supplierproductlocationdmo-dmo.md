---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aeb9825b7a357d1483d339031200e00fae9fef4b8f66fce54ad554219d5bd0f
title: Supplier Product Location DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-supplierproductlocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductlocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f008d81f63b18f43dd44fbe250c72c72f0033822efde515d1f9461e6526a82d7
products:
  - Data 360
---
# Supplier Product Location DMO

Links a supplier product to the location where it is manufactured or sourced, solving the multi-site allocation problem.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SupplierProductLocation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupplierProductId** has a FOREIGNKEY relationship with the [Supplier Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.md) `Id` field.
- **AssociatedLocationId** has a FOREIGNKEY relationship with the [Account Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountlocationdmo-dmo.md) `Id` field.


## Fields

- [AssociatedLocationId](#associatedlocationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [SupplierProductId](#supplierproductid)
- [SupplierProductLocationName](#supplierproductlocationname)

### AssociatedLocationId

- **Field API Name:** `AssociatedLocationId__c`
- **Data Type:** TEXT
- **Description:** The location where the supplier product is manufactured or sourced.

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
- **Description:** Unique identifier for the supplier product location record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SupplierProductId

- **Field API Name:** `SupplierProductId__c`
- **Data Type:** TEXT
- **Description:** The supplier product that is associated with this location.

### SupplierProductLocationName

- **Field API Name:** `SupplierProductLocationName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated unique name of the supplier product location record.
