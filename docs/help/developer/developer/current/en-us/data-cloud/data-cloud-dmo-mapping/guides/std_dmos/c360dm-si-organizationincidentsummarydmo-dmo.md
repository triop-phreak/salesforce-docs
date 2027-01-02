---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b600cbe19e7be2389f62984eea4012f3123d699c2704dedeb11f751809de41b2
title: Organization Incident Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-organizationincidentsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-organizationincidentsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aec029ec79ca78f9438156b7f871df4341319715c6efec54ae184947d1ce40c
products:
  - Data 360
---
# Organization Incident Summary DMO

## Object Properties

**Object API Name:** `ssot__OrganizationIncidentSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccount** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [CategoryId](#categoryid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CorrectiveActionType](#correctiveactiontype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [FineAmount](#fineamount)
- [HazardType](#hazardtype)
- [HoursWorkedNumber](#hoursworkednumber)
- [Id](#id)
- [IncidentCount](#incidentcount)
- [IncidentSubtypeCode](#incidentsubtypecode)
- [IncidentType](#incidenttype)
- [InternalOrganizationId](#internalorganizationid)
- [IsWorkRelated](#isworkrelated)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccount](#kq_subsidiaryaccount)
- [LostHoursCt](#losthoursct)
- [MonetaryLossAmount](#monetarylossamount)
- [Name](#name)
- [PenaltyType](#penaltytype)
- [SubsidiaryAccount](#subsidiaryaccount)
- [WorkingDaysReportingPeriodNbr](#workingdaysreportingperiodnbr)
- [WorkingHoursDayNbr](#workinghoursdaynbr)

### CategoryId

- **Field API Name:** `ssot__CategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CorrectiveActionType

- **Field API Name:** `ssot__CorrectiveActionType__c`
- **Data Type:** TEXT
- **Description:** The type of corrective action that can be taken to resolve the incident.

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
- **Description:** The description of the incident statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the incident statistics are generated.

### FineAmount

- **Field API Name:** `ssot__FineAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of fine that's paid as a penalty for the incident.

### HazardType

- **Field API Name:** `ssot__HazardType__c`
- **Data Type:** TEXT
- **Description:** The type of hazard caused by the incident.

### HoursWorkedNumber

- **Field API Name:** `ssot__HoursWorkedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of hours worked for the organization.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OrganizationIncidentSummary record. Maximum size is 15 characters.

### IncidentCount

- **Field API Name:** `ssot__IncidentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of incidents based on a combination of category, incident type, incident subtype, and hazard type.

### IncidentSubtypeCode

- **Field API Name:** `ssot__IncidentSubtypeCode__c`
- **Data Type:** TEXT
- **Description:** The subtype of the incident.

### IncidentType

- **Field API Name:** `ssot__IncidentType__c`
- **Data Type:** TEXT
- **Description:** The type of the incident.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsWorkRelated

- **Field API Name:** `ssot__IsWorkRelated__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the incident is work-related (true) or not (false).

### KQ_DisclsReportingPeriodId

- **Field API Name:** `KQ_DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclsReportingPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccount

- **Field API Name:** `KQ_SubsidiaryAccount__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccount

### LostHoursCt

- **Field API Name:** `LostHoursCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of hours lost to injuries and fatalities from work-related accidents and ill health.

### MonetaryLossAmount

- **Field API Name:** `ssot__MonetaryLossAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of monetary loss for an incident category.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### PenaltyType

- **Field API Name:** `ssot__PenaltyType__c`
- **Data Type:** TEXT
- **Description:** The type of penalty that's applicable for the incident.

### SubsidiaryAccount

- **Field API Name:** `ssot__SubsidiaryAccount__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.

### WorkingDaysReportingPeriodNbr

- **Field API Name:** `WorkingDaysReportingPeriodNbr__c`
- **Data Type:** DOUBLE
- **Description:** The working days in the reporting period for the organization. Use this value to calculate the total hours worked by the organization's workforce.

### WorkingHoursDayNbr

- **Field API Name:** `WorkingHoursDayNbr__c`
- **Data Type:** DOUBLE
- **Description:** The average daily working hours for employees. Use this value to calculate the total hours worked by the organization's workforce.
