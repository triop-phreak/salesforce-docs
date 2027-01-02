---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bf891d5f380a0776f33c1b5a6d06e35ceb5be152c56c371fdb1bdd20567e48a
title: Shipping Carrier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shippingcarrierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shippingcarrierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39406a11d199d134edc406cb5c9f3f11e255ea31f11fc9b4a615dfdddd09163f
products:
  - Data 360
---
# Shipping Carrier DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ShippingCarrier_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalReferenceIdentifier](#externalreferenceidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ManagedShippingCarrier](#managedshippingcarrier)
- [ShipFromCountry](#shipfromcountry)
- [ShippingCarrierName](#shippingcarriername)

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

### ExternalReferenceIdentifier

- **Field API Name:** `ExternalReferenceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external reference identifier.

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

### ManagedShippingCarrier

- **Field API Name:** `ManagedShippingCarrier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the managed shipping carrier.

### ShipFromCountry

- **Field API Name:** `ShipFromCountry__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ship from country.

### ShippingCarrierName

- **Field API Name:** `ShippingCarrierName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping carrier name.
