---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 373408b1795e77873c49d758e74110266e2ed76373be8d25317d672ddca96e89
title: Cc Fact Customer Registration DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccfactcustomerregistrationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccfactcustomerregistrationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 099c271d30aff764ddef6ac9c8c4fc3d6b679d29720840af368bc0fd6ffa88ee
products:
  - Data 360
---
# Cc Fact Customer Registration DMO

This DMO contains customer registration fact data from ccdw_fact_customer_registration. Each record represents a customer registration event, capturing visitor, customer, and site context along with temporal dimensions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcFactCustomerRegistration_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UtcRegistrationDayId** has a FOREIGNKEY relationship with the [Cc Dim Date DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.md) `Id` field.
- **UtcRegistrationTimeId** has a FOREIGNKEY relationship with the [Cc Dim Time DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.md) `Id` field.
- **StandardRegistrationDayId** has a FOREIGNKEY relationship with the [Cc Dim Date DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.md) `Id` field.
- **StandardRegistrationTimeId** has a FOREIGNKEY relationship with the [Cc Dim Time DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.md) `Id` field.
- **StandardRegistrationTimezoneId** has a FOREIGNKEY relationship with the [Cc Dim Time Zone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimezonedmo-dmo.md) `Id` field.
- **RegistrationSiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.
- **CustomerId** has a FOREIGNKEY relationship with the [Cc Dim Customer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcustomerdmo-dmo.md) `Id` field.
- **LocaleId** has a FOREIGNKEY relationship with the [Cc Dim Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimlocaledmo-dmo.md) `Id` field.
- **UserAgentId** has a FOREIGNKEY relationship with the [Cc Dim User Agent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimuseragentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CustomerId](#customerid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CustomerId](#kq_customerid)
- [KQ_Id](#kq_id)
- [KQ_LocaleId](#kq_localeid)
- [KQ_RegistrationSiteId](#kq_registrationsiteid)
- [KQ_StandardRegistrationDayId](#kq_standardregistrationdayid)
- [KQ_StandardRegistrationTimeId](#kq_standardregistrationtimeid)
- [KQ_StandardRegistrationTimezoneId](#kq_standardregistrationtimezoneid)
- [KQ_UserAgentId](#kq_useragentid)
- [KQ_UtcRegistrationDayId](#kq_utcregistrationdayid)
- [KQ_UtcRegistrationTimeId](#kq_utcregistrationtimeid)
- [LocaleId](#localeid)
- [RegistrationSiteId](#registrationsiteid)
- [StandardRegistrationDayId](#standardregistrationdayid)
- [StandardRegistrationTimeId](#standardregistrationtimeid)
- [StandardRegistrationTimestamp](#standardregistrationtimestamp)
- [StandardRegistrationTimezoneId](#standardregistrationtimezoneid)
- [UserAgentId](#useragentid)
- [UtcRegistrationDayId](#utcregistrationdayid)
- [UtcRegistrationTimeId](#utcregistrationtimeid)
- [UtcRegistrationTimestamp](#utcregistrationtimestamp)
- [UtcUpdateTimestamp](#utcupdatetimestamp)
- [VisitorIdentifier](#visitoridentifier)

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
- **Description:** Unique identifier for a customer registration.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_RegistrationSiteId

- **Field API Name:** `KQ_RegistrationSiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegistrationSiteId

### KQ_StandardRegistrationDayId

- **Field API Name:** `KQ_StandardRegistrationDayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardRegistrationDayId

### KQ_StandardRegistrationTimeId

- **Field API Name:** `KQ_StandardRegistrationTimeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardRegistrationTimeId

### KQ_StandardRegistrationTimezoneId

- **Field API Name:** `KQ_StandardRegistrationTimezoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardRegistrationTimezoneId

### KQ_UserAgentId

- **Field API Name:** `KQ_UserAgentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserAgentId

### KQ_UtcRegistrationDayId

- **Field API Name:** `KQ_UtcRegistrationDayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtcRegistrationDayId

### KQ_UtcRegistrationTimeId

- **Field API Name:** `KQ_UtcRegistrationTimeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtcRegistrationTimeId

### LocaleId

- **Field API Name:** `LocaleId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_locale.

### RegistrationSiteId

- **Field API Name:** `RegistrationSiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site where the registration occurred.

### StandardRegistrationDayId

- **Field API Name:** `StandardRegistrationDayId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_date for the standard registration day.

### StandardRegistrationTimeId

- **Field API Name:** `StandardRegistrationTimeId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_time for the standard registration time.

### StandardRegistrationTimestamp

- **Field API Name:** `StandardRegistrationTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of the registration, in standard time.

### StandardRegistrationTimezoneId

- **Field API Name:** `StandardRegistrationTimezoneId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_timezone for the standard registration time zone.

### UserAgentId

- **Field API Name:** `UserAgentId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_user_agent.

### UtcRegistrationDayId

- **Field API Name:** `UtcRegistrationDayId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_date for the UTC registration day.

### UtcRegistrationTimeId

- **Field API Name:** `UtcRegistrationTimeId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_time for the UTC registration time.

### UtcRegistrationTimestamp

- **Field API Name:** `UtcRegistrationTimestamp__c`
- **Data Type:** DATETIME
- **Description:** UTC timestamp of the registration.

### UtcUpdateTimestamp

- **Field API Name:** `UtcUpdateTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Last modified UTC timestamp of this record.

### VisitorIdentifier

- **Field API Name:** `VisitorIdentifier__c`
- **Data Type:** TEXT
- **Description:** Anonymous visitor ID.
