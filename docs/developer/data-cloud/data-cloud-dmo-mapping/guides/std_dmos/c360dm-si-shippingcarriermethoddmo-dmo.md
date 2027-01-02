---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8432090321b814ae9d3d649791060956c8f9e91399d08f7bb1632555cfcd178
title: Shipping Carrier Method DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shippingcarriermethoddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shippingcarriermethoddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58bfcab7e13d9e662254f3c5788c9441effa300298bfef75f97c925ec0d23319
products:
  - Data 360
---
# Shipping Carrier Method DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ShippingCarrierMethod_std__dlm`  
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
- [ManagedShippingCarrierMethod](#managedshippingcarriermethod)
- [MaxTransitTime](#maxtransittime)
- [MinTransitTime](#mintransittime)
- [ShippingAreaType](#shippingareatype)
- [ShippingCarrierId](#shippingcarrierid)
- [ShippingScope](#shippingscope)
- [TransitTimeUnit](#transittimeunit)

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

### ManagedShippingCarrierMethod

- **Field API Name:** `ManagedShippingCarrierMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the managed shipping carrier method.

### MaxTransitTime

- **Field API Name:** `MaxTransitTime__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the max transit time. Do not include currency symbols or commas.

### MinTransitTime

- **Field API Name:** `MinTransitTime__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the min transit time. Do not include currency symbols or commas.

### ShippingAreaType

- **Field API Name:** `ShippingAreaType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping area type.

### ShippingCarrierId

- **Field API Name:** `ShippingCarrierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShippingScope

- **Field API Name:** `ShippingScope__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping scope.

### TransitTimeUnit

- **Field API Name:** `TransitTimeUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the transit time unit.
