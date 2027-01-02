---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e17d421dcafc9d2b2efadbae247d7f01e5ef6e866af896ef937a84f2341bee7c
title: Care Gap DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caregapdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caregapdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acbfc79bc86eff31563d7fa5600345537e0835d2718c3653661c8b263e86cbc8
products:
  - Data 360
---
# Care Gap DMO

Represents a gap in care for a patient based on clinical measures and problem definitions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareGap_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ClinicalMeasureId** has a FOREIGNKEY relationship with the [Clinical Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalmeasuredmo-dmo.md) `Id` field.
- **CareBarrierId** has a FOREIGNKEY relationship with the [Care Barrier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carebarrier2dmo-dmo.md) `Id` field.
- **HealthConditionId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **ProblemDefinitionId** has a FOREIGNKEY relationship with the [Health Condition Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthconditiondefinitiondmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **Id** has a FOREIGNKEY relationship with the [Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taskdmo-dmo.md) `RelatedItemToId` field.
- **AccountId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `PrimaryAccountId` field.


## Fields

- [AccountId](#accountid)
- [CareBarrierId](#carebarrierid)
- [CareGapName](#caregapname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalMeasureId](#clinicalmeasureid)
- [ClosedDateTime](#closeddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [HealthConditionId](#healthconditionid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_CareBarrierId](#kq_carebarrierid)
- [KQ_ClinicalMeasureId](#kq_clinicalmeasureid)
- [KQ_HealthConditionId](#kq_healthconditionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProblemDefinitionId](#kq_problemdefinitionid)
- [LastEvaluatedDateTime](#lastevaluateddatetime)
- [MemberEvaluationStatus](#memberevaluationstatus)
- [OwnerId](#ownerid)
- [ProblemDefinitionId](#problemdefinitionid)
- [RecordOriginType](#recordorigintype)
- [ReportingPeriodEndDateTime](#reportingperiodenddatetime)
- [ReportingPeriodStartDateTime](#reportingperiodstartdatetime)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [SourceSystemName](#sourcesystemname)
- [Status](#status)
- [StatusReason](#statusreason)
- [TargetResolutionDateTime](#targetresolutiondatetime)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the care gap.

### CareBarrierId

- **Field API Name:** `CareBarrierId__c`
- **Data Type:** TEXT
- **Description:** The care barrier associated with the care gap.

### CareGapName

- **Field API Name:** `CareGapName__c`
- **Data Type:** TEXT
- **Description:** The name of the care gap.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalMeasureId

- **Field API Name:** `ClinicalMeasureId__c`
- **Data Type:** TEXT
- **Description:** The clinical measure associated with the care gap.

### ClosedDateTime

- **Field API Name:** `ClosedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the status of the care gap was updated to Closed.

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
- **Description:** The description of the care gap.

### HealthConditionId

- **Field API Name:** `HealthConditionId__c`
- **Data Type:** TEXT
- **Description:** The health condition associated with the care gap.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The individual associated with the care gap.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CareBarrierId

- **Field API Name:** `KQ_CareBarrierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareBarrierId

### KQ_ClinicalMeasureId

- **Field API Name:** `KQ_ClinicalMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalMeasureId

### KQ_HealthConditionId

- **Field API Name:** `KQ_HealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProblemDefinitionId

- **Field API Name:** `KQ_ProblemDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProblemDefinitionId

### LastEvaluatedDateTime

- **Field API Name:** `LastEvaluatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the care gap was last evaluated.

### MemberEvaluationStatus

- **Field API Name:** `MemberEvaluationStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the measure evaluation. Possible values are: EvaluationComplete, EvaluationError, EvaluationInProgress, ManuallyClosed, ManuallyExcluded, ManuallyOpened

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** ID of the record owner.

### ProblemDefinitionId

- **Field API Name:** `ProblemDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The problem definition associated with the care gap.

### RecordOriginType

- **Field API Name:** `RecordOriginType__c`
- **Data Type:** TEXT
- **Description:** Specifies the method used for retrieving or creating the care gap record. Possible values are: Calculated, Imported, ManuallyCreated

### ReportingPeriodEndDateTime

- **Field API Name:** `ReportingPeriodEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date of the care gap reporting period.

### ReportingPeriodStartDateTime

- **Field API Name:** `ReportingPeriodStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of the care gap reporting period.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the record in the external source system.

### SourceSystemModifiedDateTime

- **Field API Name:** `SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date that the record was last modified in the external source system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of external source system from which the record was imported.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the care gap. Possible values are: Closed, Excluded, Open

### StatusReason

- **Field API Name:** `StatusReason__c`
- **Data Type:** TEXT
- **Description:** The reason for force closing the care gap.

### TargetResolutionDateTime

- **Field API Name:** `TargetResolutionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The target resolution date of a care gap for a patient.
