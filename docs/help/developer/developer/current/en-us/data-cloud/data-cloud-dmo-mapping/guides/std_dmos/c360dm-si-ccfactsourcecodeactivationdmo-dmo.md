---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9369ecf703b32e8afeaf80059bbc11728af8e44486db50842b517aaada5dc80
title: Cc Fact Source Code Activation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccfactsourcecodeactivationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccfactsourcecodeactivationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bea2751ea00fd6078ecb200bda4056ce5df43a5846ffb590ed382a05ca4a0f7
products:
  - Data 360
---
# Cc Fact Source Code Activation DMO

This DMO stores source code activation events. Each record represents a single activation of a source code by a visitor or customer.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcFactSourceCodeActivation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UtcActivationDayId** has a FOREIGNKEY relationship with the [Cc Dim Date DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.md) `Id` field.
- **UtcActivationTimeId** has a FOREIGNKEY relationship with the [Cc Dim Time DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.md) `Id` field.
- **StandardActivationDayId** has a FOREIGNKEY relationship with the [Cc Dim Date DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.md) `Id` field.
- **StandardActivationTimeId** has a FOREIGNKEY relationship with the [Cc Dim Time DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.md) `Id` field.
- **StandardActivationTimeZoneId** has a FOREIGNKEY relationship with the [Cc Dim Time Zone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimezonedmo-dmo.md) `Id` field.
- **SourceCodeGroupId** has a FOREIGNKEY relationship with the [Cc Dim Source Code Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsourcecodegroupdmo-dmo.md) `Id` field.
- **ActivationSiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.
- **CustomerId** has a FOREIGNKEY relationship with the [Cc Dim Customer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcustomerdmo-dmo.md) `Id` field.
- **LocaleId** has a FOREIGNKEY relationship with the [Cc Dim Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimlocaledmo-dmo.md) `Id` field.
- **UserAgentId** has a FOREIGNKEY relationship with the [Cc Dim User Agent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimuseragentdmo-dmo.md) `Id` field.


## Fields

- [ActivationSiteId](#activationsiteid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CustomerId](#customerid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActivationSiteId](#kq_activationsiteid)
- [KQ_CustomerId](#kq_customerid)
- [KQ_Id](#kq_id)
- [KQ_LocaleId](#kq_localeid)
- [KQ_SourceCodeGroupId](#kq_sourcecodegroupid)
- [KQ_StandardActivationDayId](#kq_standardactivationdayid)
- [KQ_StandardActivationTimeId](#kq_standardactivationtimeid)
- [KQ_StandardActivationTimeZoneId](#kq_standardactivationtimezoneid)
- [KQ_UserAgentId](#kq_useragentid)
- [KQ_UtcActivationDayId](#kq_utcactivationdayid)
- [KQ_UtcActivationTimeId](#kq_utcactivationtimeid)
- [LocaleId](#localeid)
- [NaturalSourceCodeId](#naturalsourcecodeid)
- [SourceCodeGroupId](#sourcecodegroupid)
- [SourceCodeStatus](#sourcecodestatus)
- [StandardActivationDayId](#standardactivationdayid)
- [StandardActivationTimeId](#standardactivationtimeid)
- [StandardActivationTimestamp](#standardactivationtimestamp)
- [StandardActivationTimeZoneId](#standardactivationtimezoneid)
- [UserAgentId](#useragentid)
- [UtcActivationDayId](#utcactivationdayid)
- [UtcActivationTimeId](#utcactivationtimeid)
- [UtcActivationTimestamp](#utcactivationtimestamp)
- [UtcUpdateTimestamp](#utcupdatetimestamp)
- [VisitorId](#visitorid)

### ActivationSiteId

- **Field API Name:** `ActivationSiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site for the activation site.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CustomerId

- **Field API Name:** `CustomerId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_customer.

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
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a source code activation event.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActivationSiteId

- **Field API Name:** `KQ_ActivationSiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivationSiteId

### KQ_CustomerId

- **Field API Name:** `KQ_CustomerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustomerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocaleId

- **Field API Name:** `KQ_LocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocaleId

### KQ_SourceCodeGroupId

- **Field API Name:** `KQ_SourceCodeGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceCodeGroupId

### KQ_StandardActivationDayId

- **Field API Name:** `KQ_StandardActivationDayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardActivationDayId

### KQ_StandardActivationTimeId

- **Field API Name:** `KQ_StandardActivationTimeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardActivationTimeId

### KQ_StandardActivationTimeZoneId

- **Field API Name:** `KQ_StandardActivationTimeZoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardActivationTimeZoneId

### KQ_UserAgentId

- **Field API Name:** `KQ_UserAgentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserAgentId

### KQ_UtcActivationDayId

- **Field API Name:** `KQ_UtcActivationDayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtcActivationDayId

### KQ_UtcActivationTimeId

- **Field API Name:** `KQ_UtcActivationTimeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtcActivationTimeId

### LocaleId

- **Field API Name:** `LocaleId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_locale.

### NaturalSourceCodeId

- **Field API Name:** `NaturalSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Normalized source code identifier.

### SourceCodeGroupId

- **Field API Name:** `SourceCodeGroupId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_source_code_group.

### SourceCodeStatus

- **Field API Name:** `SourceCodeStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the source code activation.

### StandardActivationDayId

- **Field API Name:** `StandardActivationDayId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_date for the standard activation day.

### StandardActivationTimeId

- **Field API Name:** `StandardActivationTimeId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_time for the standard activation time.

### StandardActivationTimestamp

- **Field API Name:** `StandardActivationTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of the source code activation, in standard time.

### StandardActivationTimeZoneId

- **Field API Name:** `StandardActivationTimeZoneId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_timezone for the standard activation time zone.

### UserAgentId

- **Field API Name:** `UserAgentId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_user_agent.

### UtcActivationDayId

- **Field API Name:** `UtcActivationDayId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_date for the UTC activation day.

### UtcActivationTimeId

- **Field API Name:** `UtcActivationTimeId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_time for the UTC activation time.

### UtcActivationTimestamp

- **Field API Name:** `UtcActivationTimestamp__c`
- **Data Type:** DATETIME
- **Description:** UTC timestamp of the source code activation.

### UtcUpdateTimestamp

- **Field API Name:** `UtcUpdateTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Last modified UTC timestamp of this record.

### VisitorId

- **Field API Name:** `VisitorId__c`
- **Data Type:** TEXT
- **Description:** Anonymous visitor ID.
