---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 080f3bb007809448e11e8ab1de4738f127d47ef94502fd0d8f598a43e0ad80d4
title: Operating Hours DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-operatinghoursdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd713f0b057bfe30071f5527cd6aab9a861410cc5a7ff89da09333060a9b999f
products:
  - Data 360
---
# Operating Hours DMO

## Object Properties

**Object API Name:** `ssot__OperatingHours__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Friday_EndTime](#friday_endtime)
- [Friday_StartTime](#friday_starttime)
- [HoursType](#hourstype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isActive](#isactive)
- [isDefault](#isdefault)
- [IsTimeSlotUsed](#istimeslotused)
- [KQ_Id](#kq_id)
- [Monday_EndTime](#monday_endtime)
- [Monday_StartTime](#monday_starttime)
- [Name](#name)
- [Saturday_EndTime](#saturday_endtime)
- [Saturday_StartTime](#saturday_starttime)
- [Sunday_EndTime](#sunday_endtime)
- [Sunday_StartTime](#sunday_starttime)
- [Thursday_EndTime](#thursday_endtime)
- [Thursday_StartTime](#thursday_starttime)
- [TimeZone](#timezone)
- [Tuesday_EndTime](#tuesday_endtime)
- [Tuesday_StartTime](#tuesday_starttime)
- [Wednesday_EndTime](#wednesday_endtime)
- [Wednesday_StartTime](#wednesday_starttime)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the operating hours. Add any details that aren’t included in the name.

### Friday_EndTime

- **Field API Name:** `ssot__Friday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the friday end time.

### Friday_StartTime

- **Field API Name:** `ssot__Friday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the friday start time.

### HoursType

- **Field API Name:** `ssot__HoursType__c`
- **Data Type:** TEXT
- **Description:** The type of operating hours. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OperatingHours record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isActive

- **Field API Name:** `ssot__isActive__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the business hours are active (true) or not active (false).

### isDefault

- **Field API Name:** `ssot__isDefault__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the business hours are set as the default business hours (true) or not (false).

### IsTimeSlotUsed

- **Field API Name:** `ssot__IsTimeSlotUsed__c`
- **Data Type:** TEXT
- **Description:** Whether the related hours are populated in normalized form in the Operating Hours Time Slot entity.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Monday_EndTime

- **Field API Name:** `ssot__Monday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the monday end time.

### Monday_StartTime

- **Field API Name:** `ssot__Monday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the monday start time.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the operating hours. For example, Summer Hours, Winter Hours, orPeak Season Hours.

### Saturday_EndTime

- **Field API Name:** `ssot__Saturday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the saturday end time.

### Saturday_StartTime

- **Field API Name:** `ssot__Saturday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the saturday start time.

### Sunday_EndTime

- **Field API Name:** `ssot__Sunday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sunday end time.

### Sunday_StartTime

- **Field API Name:** `ssot__Sunday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sunday start time.

### Thursday_EndTime

- **Field API Name:** `ssot__Thursday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the thursday end time.

### Thursday_StartTime

- **Field API Name:** `ssot__Thursday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the thursday start time.

### TimeZone

- **Field API Name:** `ssot__TimeZone__c`
- **Data Type:** TEXT
- **Description:** The time zone that the operating hours fall within.

### Tuesday_EndTime

- **Field API Name:** `ssot__Tuesday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tuesday end time.

### Tuesday_StartTime

- **Field API Name:** `ssot__Tuesday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tuesday start time.

### Wednesday_EndTime

- **Field API Name:** `ssot__Wednesday_EndTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the wednesday end time.

### Wednesday_StartTime

- **Field API Name:** `ssot__Wednesday_StartTime__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the wednesday start time.
