---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04ad4949f4339562f4040851092e16cb4a6de56f691581ed3ae3cd384c1edfa5
title: Tax Notice Code DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxnoticecodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxnoticecodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f4ecc95388e830d41c00a40bd17f8bb3325239809c1ffbe2e5ee9ab506fb605
products:
  - Data 360
---
# Tax Notice Code DMO

A catalog of standard notice types issued by a tax authority (e.g. CP2000, CP14, 143(1)), defining each type's code, title, and response window for reuse across individual notices.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxNoticeCode_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentNoticeCodeId** has a FOREIGNKEY relationship with the [Tax Notice Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxnoticecodedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [ExternalUrl](#externalurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [ParentNoticeCodeId](#parentnoticecodeid)
- [ResponseWindowDaysCount](#responsewindowdayscount)
- [SubjectText](#subjecttext)
- [TaxNoticeCodeName](#taxnoticecodename)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A summary of the tax notice code.

### EffectiveFromDate

- **Field API Name:** `EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this notice code takes effect.

### EffectiveToDate

- **Field API Name:** `EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when this notice code expires.

### ExternalUrl

- **Field API Name:** `ExternalUrl__c`
- **Data Type:** TEXT
- **Description:** A link to the tax authority's published reference page for this notice code.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique ID of this tax notice code.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified.

### ParentNoticeCodeId

- **Field API Name:** `ParentNoticeCodeId__c`
- **Data Type:** TEXT
- **Description:** The parent tax notice code for this record.

### ResponseWindowDaysCount

- **Field API Name:** `ResponseWindowDaysCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of days a taxpayer has to respond to notices of this type.

### SubjectText

- **Field API Name:** `SubjectText__c`
- **Data Type:** TEXT
- **Description:** A short description of the tax notice code.

### TaxNoticeCodeName

- **Field API Name:** `TaxNoticeCodeName__c`
- **Data Type:** TEXT
- **Description:** The display name of this tax notice code. For example, CP2000, CP14, 143(1).
