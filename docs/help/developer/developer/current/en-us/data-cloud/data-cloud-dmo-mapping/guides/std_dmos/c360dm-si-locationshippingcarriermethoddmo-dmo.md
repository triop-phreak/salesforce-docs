---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fd638e4d7400f963c3cc406e606f89c02ddfa993b8d61b8cceea37ba42d653a
title: Location Shipping Carrier Method DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-locationshippingcarriermethoddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationshippingcarriermethoddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cf248cd067bc89ad5bcff6574da6d7f43d2c48b343e931c4e727d8ee29dbf3e
products:
  - Data 360
---
# Location Shipping Carrier Method DMO

Represents the available shipping carrier services associated with a location or location group. Allows the assignment of different shipping methods to a specific location and enables flexibility and customization in the shipping process

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LocationShippingCarrierMethod_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LocationSourceId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **LocationSourceId** has a FOREIGNKEY relationship with the [Location Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationgroupdmo-dmo.md) `Id` field.
- **ShippingCarrierMethodId** has a FOREIGNKEY relationship with the [Shipping Carrier Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shippingcarriermethoddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LocationSourceId](#kq_locationsourceid)
- [KQ_ShippingCarrierMethodId](#kq_shippingcarriermethodid)
- [LocationSourceId](#locationsourceid)
- [LocationSourceObject](#locationsourceobject)
- [ShippingCarrierMethodId](#shippingcarriermethodid)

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationSourceId

- **Field API Name:** `KQ_LocationSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationSourceId

### KQ_ShippingCarrierMethodId

- **Field API Name:** `KQ_ShippingCarrierMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingCarrierMethodId

### LocationSourceId

- **Field API Name:** `LocationSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LocationSourceObject

- **Field API Name:** `LocationSourceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the location source object.

### ShippingCarrierMethodId

- **Field API Name:** `ShippingCarrierMethodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
