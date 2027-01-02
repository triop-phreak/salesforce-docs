---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03c56c7aa2b55247671401e3757e4471447775078130aa3a2c8b70cdffea0cf4
title: Campaign Cohort DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-campaigncohortdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d7a83c5c816669a32d5d43f677e935e20d6b76762a793e3df8ea7a9a0dc9c15
products:
  - Data 360
---
# Campaign Cohort DMO

A cohort of customers produced by a Marketing Expert arbiter run, formed via behavioral clustering or a predictive model.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CampaignCohort_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [ArbiterJobRunIdentifier](#arbiterjobrunidentifier)
- [ArbiterRunDateTime](#arbiterrundatetime)
- [AssignedMemberCount](#assignedmembercount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CohortName](#cohortname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [GroupingMethodType](#groupingmethodtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsColdStart](#iscoldstart)
- [TotalMemberCount](#totalmembercount)

### ArbiterJobRunIdentifier

- **Field API Name:** `ArbiterJobRunIdentifier__c`
- **Data Type:** TEXT
- **Description:** The arbiter run that created this record.

### ArbiterRunDateTime

- **Field API Name:** `ArbiterRunDateTime__c`
- **Data Type:** DATETIME
- **Description:** When that run happened; used to find the most recent run.

### AssignedMemberCount

- **Field API Name:** `AssignedMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** Distinct customers in this cohort assigned at least one campaign this run.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CohortName

- **Field API Name:** `CohortName__c`
- **Data Type:** TEXT
- **Description:** Short human label, e.g. "Lapsing high-value shoppers."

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
- **Description:** Plain-English summary of the cohort.

### GroupingMethodType

- **Field API Name:** `GroupingMethodType__c`
- **Data Type:** TEXT
- **Description:** How the cohort was formed. Values: BEHAVIORAL_CLUSTERING, PREDICTIVE_MODEL.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for this cohort.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsColdStart

- **Field API Name:** `IsColdStart__c`
- **Data Type:** BOOLEAN
- **Description:** True for the low-history cohort handled with a safe default.

### TotalMemberCount

- **Field API Name:** `TotalMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** How many customers are in this cohort.
