---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e243ad54a64440d84892a29099e82968b9ef98319a8eab4e8dca02af8de529c
title: Device DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-devicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-devicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05dd3ca87bcb314761f4bebdd07c54be63be8933e47ffefb73f4fa71413d791
products:
  - Data 360
---
# Device DMO

An electronic unit we want to track signals from e.g.fridge, watch, car

## Object Properties

**Object API Name:** `ssot__Device__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdvertiserId](#advertiserid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceEndPoints](#deviceendpoints)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceNumber](#devicenumber)
- [DeviceSystemTokenText](#devicesystemtokentext)
- [DeviceTypeId](#devicetypeid)
- [DeviceUserSessions](#deviceusersessions)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [GCMSenderId](#gcmsenderid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LanguageId](#languageid)
- [LastModifiedDate](#lastmodifieddate)
- [ManufacturerName](#manufacturername)
- [ModelName](#modelname)
- [Name](#name)
- [OSName](#osname)
- [OSVersionNumber](#osversionnumber)

### AdvertiserId

- **Field API Name:** `ssot__AdvertiserId__c`
- **Data Type:** TEXT
- **Description:** Mobile identifiers (MAIDs) like Android's AdID or Apple's IDFA.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceEndPoints

- **Field API Name:** `ssot__DeviceEndPoints__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device end points.

### DeviceLocaleId

- **Field API Name:** `ssot__DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** A geographic or political region that shares the same language and customs. Users of a software app often set their locale. Examples are en-US or fr-CH which are locales for english US or french Switzerland respectively.

### DeviceNumber

- **Field API Name:** `ssot__DeviceNumber__c`
- **Data Type:** TEXT
- **Description:** The identifier created by Salesforce Messaging used to target this Device. (Either by Push or DMP which is Advertiser Id).

### DeviceSystemTokenText

- **Field API Name:** `ssot__DeviceSystemTokenText__c`
- **Data Type:** TEXT
- **Description:** Token used to communicate with the Device.

### DeviceTypeId

- **Field API Name:** `ssot__DeviceTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceUserSessions

- **Field API Name:** `ssot__DeviceUserSessions__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device user sessions.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GCMSenderId

- **Field API Name:** `ssot__GCMSenderId__c`
- **Data Type:** TEXT
- **Description:** ID received by device similar to token to identify sender ( from address in email). Used in Auth for some devices.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Device record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LanguageId

- **Field API Name:** `ssot__LanguageId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### ManufacturerName

- **Field API Name:** `ssot__ManufacturerName__c`
- **Data Type:** TEXT
- **Description:** Manufacturer's name for the Device.

### ModelName

- **Field API Name:** `ssot__ModelName__c`
- **Data Type:** TEXT
- **Description:** Name of the device model.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** name of the device.

### OSName

- **Field API Name:** `ssot__OSName__c`
- **Data Type:** TEXT
- **Description:** Name of the Operating System.

### OSVersionNumber

- **Field API Name:** `ssot__OSVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version of the Operating System.
