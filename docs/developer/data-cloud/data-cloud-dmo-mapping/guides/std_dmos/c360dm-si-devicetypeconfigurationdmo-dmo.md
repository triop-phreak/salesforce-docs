---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 455e41f1412d251cbc3dfbcc8e72b323a1bd249bff3cad7b33e185d804872adb
title: Device Type Configuration DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-devicetypeconfigurationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-devicetypeconfigurationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0442680015171c59372716bb4ac257549aff0533a61d5999d9adefa34cde0d2
products:
  - Data 360
---
# Device Type Configuration DMO

## Object Properties

**Object API Name:** `ssot__DeviceTypeConfiguration__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceBrowser](#devicebrowser)
- [DeviceCategory](#devicecategory)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OSName](#osname)
- [OSVersionNumber](#osversionnumber)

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

### DeviceBrowser

- **Field API Name:** `ssot__DeviceBrowser__c`
- **Data Type:** TEXT
- **Description:** The browser installed on the device, such as Chrome, Firefox, or Safari.

### DeviceCategory

- **Field API Name:** `ssot__DeviceCategory__c`
- **Data Type:** TEXT
- **Description:** A classification of the device by type, such as smartphone, tablet, or desktop.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DeviceTypeConfiguration record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Device Type Name. Example : Macbook Air, Macbook Pro, Samsung Note 2, iPhone 16 Pro.

### OSName

- **Field API Name:** `ssot__OSName__c`
- **Data Type:** TEXT
- **Description:** OS Name. Example : Mac, iOS, Windows.

### OSVersionNumber

- **Field API Name:** `ssot__OSVersionNumber__c`
- **Data Type:** TEXT
- **Description:** The version of the operating system. For example, Ventura 13.4.1 is a version number of the Mac operating system. Maximum size is 255 characters.
