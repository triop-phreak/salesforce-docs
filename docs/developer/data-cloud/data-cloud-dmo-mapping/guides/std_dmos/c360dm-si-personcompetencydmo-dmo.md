---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cb4eacfae32103bc3727a847ce0fdd81c4cba43e1ae3ed1770f105f528ce638
title: Person Competency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personcompetencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personcompetencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40e2a167727354349b7888838e000416b7c6ac5affcb1a06c084d69fbf67c828
products:
  - Data 360
---
# Person Competency DMO

Represents the skills and competencies of a person.
Eg: Driver

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PersonCompetency_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CompetencyId** has a FOREIGNKEY relationship with the [Competency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competencydmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompetencyId](#competencyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_CompetencyId](#kq_competencyid)
- [KQ_Id](#kq_id)
- [PersonCompetencyStage](#personcompetencystage)
- [PersonProficiencyLevel](#personproficiencylevel)
- [QualificationLevelNumber](#qualificationlevelnumber)
- [VerificationDate](#verificationdate)
- [VerificationStatus](#verificationstatus)
- [VerificationSummaryText](#verificationsummarytext)

### AccountContactId

- **Field API Name:** `AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompetencyId

- **Field API Name:** `CompetencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective end date in the YYYY-MM-DD format.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CompetencyId

- **Field API Name:** `KQ_CompetencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompetencyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PersonCompetencyStage

- **Field API Name:** `PersonCompetencyStage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person competency stage.

### PersonProficiencyLevel

- **Field API Name:** `PersonProficiencyLevel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the person proficiency level.

### QualificationLevelNumber

- **Field API Name:** `QualificationLevelNumber__c`
- **Data Type:** DOUBLE
- **Description:** The level of qualification level number for this record.

### VerificationDate

- **Field API Name:** `VerificationDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the verification date in the YYYY-MM-DD format.

### VerificationStatus

- **Field API Name:** `VerificationStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the verification status.

### VerificationSummaryText

- **Field API Name:** `VerificationSummaryText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the verification summary text.
