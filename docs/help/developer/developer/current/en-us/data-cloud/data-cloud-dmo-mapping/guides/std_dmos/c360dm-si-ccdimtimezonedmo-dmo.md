---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4eecf5a44aa56c57d52cfed15ebade9b2dd3d34f0d968f51608efaafc7f01653
title: Cc Dim Time Zone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimtimezonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimezonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22713f6e1b399e2f2f17fb90b7408a9dda3396f55d1f698ef78e9d05f1ff92f1
products:
  - Data 360
---
# Cc Dim Time Zone DMO

This DMO contains information about different time zones.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimTimeZone_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DaylightTimeLong](#daylighttimelong)
- [DaylightTimeShort](#daylighttimeshort)
- [DisplayName](#displayname)
- [DstSavingsMillis](#dstsavingsmillis)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsObservesDst](#isobservesdst)
- [KQ_Id](#kq_id)
- [NaturalTimezoneId](#naturaltimezoneid)
- [StandardTimeLong](#standardtimelong)
- [StandardTimeShort](#standardtimeshort)
- [UtcOffsetMillis](#utcoffsetmillis)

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

### DaylightTimeLong

- **Field API Name:** `DaylightTimeLong__c`
- **Data Type:** TEXT
- **Description:** Long name for daylight saving time (for example, "Eastern Daylight Time").

### DaylightTimeShort

- **Field API Name:** `DaylightTimeShort__c`
- **Data Type:** TEXT
- **Description:** Short abbreviation for daylight saving time (for example, "EDT").

### DisplayName

- **Field API Name:** `DisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the time zone.

### DstSavingsMillis

- **Field API Name:** `DstSavingsMillis__c`
- **Data Type:** DOUBLE
- **Description:** Daylight Saving Time savings in milliseconds.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a time zone.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsObservesDst

- **Field API Name:** `IsObservesDst__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the time zone observes Daylight Saving Time.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NaturalTimezoneId

- **Field API Name:** `NaturalTimezoneId__c`
- **Data Type:** TEXT
- **Description:** Normalized time zone identifier.

### StandardTimeLong

- **Field API Name:** `StandardTimeLong__c`
- **Data Type:** TEXT
- **Description:** Long name for standard time (for example, "Eastern Standard Time").

### StandardTimeShort

- **Field API Name:** `StandardTimeShort__c`
- **Data Type:** TEXT
- **Description:** Short abbreviation for standard time (for example, "EST").

### UtcOffsetMillis

- **Field API Name:** `UtcOffsetMillis__c`
- **Data Type:** DOUBLE
- **Description:** Offset from UTC in milliseconds.
