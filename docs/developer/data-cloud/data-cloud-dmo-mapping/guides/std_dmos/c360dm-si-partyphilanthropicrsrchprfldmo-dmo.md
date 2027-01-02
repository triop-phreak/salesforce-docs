---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8130f5234b74b713dc85cfc0ed05ca56bda0535431f11051fe22217c27f2498d
title: Party Philanthropic Rsrch Prfl DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyphilanthropicrsrchprfldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyphilanthropicrsrchprfldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6893c1f9dd57156059300509555a73f0a1a45b02c806261d9bb9d4399894357
products:
  - Data 360
---
# Party Philanthropic Rsrch Prfl DMO

Captures information associated with a contact or an organization in a many-to-one relationship. Serves as a pivot point for research on the person or organization.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PartyPhilanthropicRsrchPrfl_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ResearcherAssignedId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailedSummary](#detailedsummary)
- [EndDate](#enddate)
- [HoursSpentOnResearch](#hoursspentonresearch)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsResearchCompleted](#isresearchcompleted)
- [KQ_AccountId](#kq_accountid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_ResearcherAssignedId](#kq_researcherassignedid)
- [PartyPhilanthropicResearchProfileNm](#partyphilanthropicresearchprofilenm)
- [ResearchCompletedPercent](#researchcompletedpercent)
- [ResearcherAssignedId](#researcherassignedid)
- [ResearchProfilePhase](#researchprofilephase)
- [ResearchProfileType](#researchprofiletype)
- [ShortSummary](#shortsummary)
- [StartDate](#startdate)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the research profile.

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the research profile.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the research profile.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailedSummary

- **Field API Name:** `DetailedSummary__c`
- **Data Type:** TEXT
- **Description:** A comprehensive summary of the research findings for the profile.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the research stage, used to measure the duration of the research period and assess the efficiency of the research.

### HoursSpentOnResearch

- **Field API Name:** `HoursSpentOnResearch__c`
- **Data Type:** DOUBLE
- **Description:** The total hours spent on the stage, used for resource allocation and performance tracking.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsResearchCompleted

- **Field API Name:** `IsResearchCompleted__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the research profile is complete (true) or not (false).

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ResearcherAssignedId

- **Field API Name:** `KQ_ResearcherAssignedId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResearcherAssignedId

### PartyPhilanthropicResearchProfileNm

- **Field API Name:** `PartyPhilanthropicResearchProfileNm__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the research profile.

### ResearchCompletedPercent

- **Field API Name:** `ResearchCompletedPercent__c`
- **Data Type:** PERCENT
- **Description:** The percentage of completion for the research profile stage.

### ResearcherAssignedId

- **Field API Name:** `ResearcherAssignedId__c`
- **Data Type:** TEXT
- **Description:** The team member responsible for completing the research stage, ensuring accountability and tracking workload across researchers.

### ResearchProfilePhase

- **Field API Name:** `ResearchProfilePhase__c`
- **Data Type:** TEXT
- **Description:** The research stage of the research profile. Example values include Planning, Identification, Initial Screening

### ResearchProfileType

- **Field API Name:** `ResearchProfileType__c`
- **Data Type:** TEXT
- **Description:** The type of research profile. Example values include Planned Giving, Capital Campaign

### ShortSummary

- **Field API Name:** `ShortSummary__c`
- **Data Type:** TEXT
- **Description:** A brief summary of the research findings for the profile.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the research stage, used to track the duration of the stage and create a timeline for the research process.
