---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaf302bc35ce75d5d2d31f84edd1f0589fe55b23079b30330e2005a41a3c7a8f
title: Learning DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc33519862bd84763a13e262706453f7dd2847a07e740166d9cbae8be9b17cbd
products:
  - Data 360
---
# Learning DMO

## Object Properties

**Object API Name:** `ssot__Learning__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AcademicLevel](#academiclevel)
- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [CategoryText](#categorytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CipCodeText](#cipcodetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [FormatText](#formattext)
- [Grade](#grade)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_ProviderId](#kq_providerid)
- [Name](#name)
- [ProviderId](#providerid)
- [Type](#type)

### AcademicLevel

- **Field API Name:** `ssot__AcademicLevel__c`
- **Data Type:** TEXT
- **Description:** The applicable point in the education process.

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Date the Learning framework became active.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** Date the Learning framework became inactive.

### CategoryText

- **Field API Name:** `ssot__CategoryText__c`
- **Data Type:** TEXT
- **Description:** The category of the learning.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CipCodeText

- **Field API Name:** `ssot__CipCodeText__c`
- **Data Type:** TEXT
- **Description:** Classification of Instructional Programming code that identifies the program or field of study.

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
- **Description:** Description of the Learning framework.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the Learning.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for the length of time for completion.

### FormatText

- **Field API Name:** `ssot__FormatText__c`
- **Data Type:** TEXT
- **Description:** The format in which the learning is offered.

### Grade

- **Field API Name:** `ssot__Grade__c`
- **Data Type:** TEXT
- **Description:** The grade of the learning.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Learning record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies that the Learning framework is active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning.

### ProviderId

- **Field API Name:** `ssot__ProviderId__c`
- **Data Type:** TEXT
- **Description:** The Account of the institution that provides the Learning.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Learning record Type values: Learning Program, Learning Course.
