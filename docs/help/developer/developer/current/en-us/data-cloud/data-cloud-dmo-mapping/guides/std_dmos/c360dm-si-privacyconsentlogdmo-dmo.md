---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9752be16691e7a838619800e05f86bea30e26154ea1bb9189165382e3ea858b
title: Privacy Consent Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-privacyconsentlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-privacyconsentlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54c8d0756e57d75cd509fba8249fe100d8b7821fc0a9adc81f0b381b20ede26b
products:
  - Data 360
---
# Privacy Consent Log DMO

## Object Properties

**Object API Name:** `ssot__PrivacyConsentLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConsentActionId** has a FOREIGNKEY relationship with the [Consent Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentactiondmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentActionId](#consentactionid)
- [ConsentTriggeringEventTypeId](#consenttriggeringeventtypeid)
- [ContactPointId](#contactpointid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceLat](#devicelat)
- [DeviceLgtd](#devicelgtd)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConsentActionId](#kq_consentactionid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LastModifiedDate](#lastmodifieddate)
- [PrivacyConsentActivityDttm](#privacyconsentactivitydttm)
- [PrivacyConsentLogCategoryId](#privacyconsentlogcategoryid)
- [PrivacyConsentStatusId](#privacyconsentstatusid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentActionId

- **Field API Name:** `ssot__ConsentActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ConsentTriggeringEventTypeId

- **Field API Name:** `ssot__ConsentTriggeringEventTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** A specific email address, phone number or other contact method that was used to communicate with a Party.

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

### DeviceLat

- **Field API Name:** `ssot__DeviceLat__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the device lat. Do not include currency symbols or commas.

### DeviceLgtd

- **Field API Name:** `ssot__DeviceLgtd__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the device lgtd. Do not include currency symbols or commas.

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person you are, or is, dealing with using the system.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ConsentActionId

- **Field API Name:** `KQ_ConsentActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConsentActionId

### KQ_ContactPointId

- **Field API Name:** `KQ_ContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### PrivacyConsentActivityDttm

- **Field API Name:** `ssot__PrivacyConsentActivityDttm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the privacy consent activity dttm.

### PrivacyConsentLogCategoryId

- **Field API Name:** `ssot__PrivacyConsentLogCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrivacyConsentStatusId

- **Field API Name:** `ssot__PrivacyConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
