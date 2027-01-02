---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7efff07951c48c203718153edfd068ee95b0b8cf2d1dafdff80ac5ebdccc68ca
title: Benefit Disbursement Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitdisbursementperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5b9774b95b166d2dd06b5ddabcb2f06c22eb7ffb215ab92ffda3c3f2f37e4bf
products:
  - Data 360
---
# Benefit Disbursement Period DMO

The Benefit Disbursement Period DMO represents the period of time that a disbursement is applicable to.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BenefitDisbursementPeriod_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AcademicYear](#academicyear)
- [BenefitDisbursementPeriodName](#benefitdisbursementperiodname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveSapStatus](#effectivesapstatus)
- [EndDate](#enddate)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [SapStatus](#sapstatus)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [StartDate](#startdate)

### AcademicYear

- **Field API Name:** `AcademicYear__c`
- **Data Type:** TEXT
- **Description:** The academic year that's associated with the benefit disbursement period.

### BenefitDisbursementPeriodName

- **Field API Name:** `BenefitDisbursementPeriodName__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit disbursement period.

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

### EffectiveSapStatus

- **Field API Name:** `EffectiveSapStatus__c`
- **Data Type:** TEXT
- **Description:** The learner's satisfactory academic progress status after any successful appeals, academic plans, or other judgements are considered.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the academic interval. This value is used to determine the length of the disbursement period.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the benefit disbursement period.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### SapStatus

- **Field API Name:** `SapStatus__c`
- **Data Type:** TEXT
- **Description:** The learner's satisfactory academic progress status at the end of the previous academic interval.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The code used to identify the origin of the benefit disbursement period.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the academic interval. This is the earliest possible disbursement date.
