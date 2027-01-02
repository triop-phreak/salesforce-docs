---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a692346cada4e09cc69928b722b87d5b19c71a4f396947a4a00b3da4d6d3c609
title: Mng Event Resource Preference DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventresourcepreferencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventresourcepreferencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abf2a906d7179b92d701a1cede6251e900d4ceaea3a5437719f6488f4d1191e4
products:
  - Data 360
---
# Mng Event Resource Preference DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventResourcePreference_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventResourceId** has a FOREIGNKEY relationship with the [Mng Event Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventresourcedmo-dmo.md) `Id` field.
- **RequestedResourceId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **RequestedResourceId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **RequestedResourceId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ResourceLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ResourceLocationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ResourceAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **ResourceAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [Amount](#amount)
- [BookingConfirmationText](#bookingconfirmationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ManagedEventResourceId](#kq_managedeventresourceid)
- [KQ_RequestedResourceId](#kq_requestedresourceid)
- [KQ_ResourceAddressId](#kq_resourceaddressid)
- [KQ_ResourceLocationId](#kq_resourcelocationid)
- [LocationId](#locationid)
- [ManagedEventResourceId](#managedeventresourceid)
- [Quantity](#quantity)
- [RankNumber](#ranknumber)
- [RequestedResourceId](#requestedresourceid)
- [RequestedResourceObjectId](#requestedresourceobjectid)
- [ResourceAddressId](#resourceaddressid)
- [ResourceAddressObject](#resourceaddressobject)
- [ResourceLocationId](#resourcelocationid)
- [ResourceLocationObject](#resourcelocationobject)
- [ServiceName](#servicename)
- [Status](#status)
- [VendorName](#vendorname)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** Specifies the account associated with the managed event resource preference.

### Amount

- **Field API Name:** `Amount__c`
- **Data Type:** CURRENCY
- **Description:** Specifies the monetary amount associated with managed event resources.

### BookingConfirmationText

- **Field API Name:** `BookingConfirmationText__c`
- **Data Type:** TEXT
- **Description:** The unique confirmation number, URL, or reference code provided by the vendor or internal booking system.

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
- **Description:** The ID of the managed event resource preference.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ManagedEventResourceId

- **Field API Name:** `KQ_ManagedEventResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventResourceId

### KQ_RequestedResourceId

- **Field API Name:** `KQ_RequestedResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestedResourceId

### KQ_ResourceAddressId

- **Field API Name:** `KQ_ResourceAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResourceAddressId

### KQ_ResourceLocationId

- **Field API Name:** `KQ_ResourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResourceLocationId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** Specifies the location associated with the managed event resource preference.

### ManagedEventResourceId

- **Field API Name:** `ManagedEventResourceId__c`
- **Data Type:** TEXT
- **Description:** The record that contains the details of the managed event resource that's requested.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of items required for the managed event resources.

### RankNumber

- **Field API Name:** `RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the rank of the preference when there are multiple preferences for a managed event resource.

### RequestedResourceId

- **Field API Name:** `RequestedResourceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the resource that's requested.

### RequestedResourceObjectId

- **Field API Name:** `RequestedResourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The object name of the resource that's requested.

### ResourceAddressId

- **Field API Name:** `ResourceAddressId__c`
- **Data Type:** TEXT
- **Description:** Specifies the address associated with the managed event resource preference with respect to a location or account. It refers to an Address for Locations, or a Contact Point Address for Accounts.

### ResourceAddressObject

- **Field API Name:** `ResourceAddressObject__c`
- **Data Type:** TEXT
- **Description:** The Object name of the Resource Address

### ResourceLocationId

- **Field API Name:** `ResourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Specifies the location or account that is associated with the managed event resource preference.

### ResourceLocationObject

- **Field API Name:** `ResourceLocationObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the resource location.

### ServiceName

- **Field API Name:** `ServiceName__c`
- **Data Type:** TEXT
- **Description:** The details of the service required for the managed event resource preference.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the current state of the managed event resource preference. For example, confirmed, pending, or cancelled.

### VendorName

- **Field API Name:** `VendorName__c`
- **Data Type:** TEXT
- **Description:** The details of the vendor required for the managed event resource preference.
