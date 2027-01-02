---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9b161917b6250e0f084deee178a7c4801e52ce1b83b56730553940d8dae8f4d
title: Patient Health Reaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patienthealthreactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthreactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e3b932eea4fc4dda71e729262acc8552208547116581a05a406a7162e0cdc5f
products:
  - Data 360
---
# Patient Health Reaction DMO

## Object Properties

**Object API Name:** `ssot__PatientHealthReaction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManifestedSymptomId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ExposureRouteCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CausativeSubstanceCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CareObservationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **ParentReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **ParentReferenceRecordId** has a FOREIGNKEY relationship with the [Allergy Intolerance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-allergyintolerancedmo-dmo.md) `Id` field.


## Fields

- [CareObservationId](#careobservationid)
- [CausativeSubstanceCodeId](#causativesubstancecodeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailsText](#detailstext)
- [DiagnosisSeverityCode](#diagnosisseveritycode)
- [ExposureRouteCodeId](#exposureroutecodeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSelfReported](#isselfreported)
- [KQ_CareObservationId](#kq_careobservationid)
- [KQ_CausativeSubstanceCodeId](#kq_causativesubstancecodeid)
- [KQ_ExposureRouteCodeId](#kq_exposureroutecodeid)
- [KQ_Id](#kq_id)
- [KQ_ManifestedSymptomId](#kq_manifestedsymptomid)
- [KQ_ParentReferenceRecordId](#kq_parentreferencerecordid)
- [ManifestedSymptomId](#manifestedsymptomid)
- [Name](#name)
- [OnsetDateTime](#onsetdatetime)
- [ParentReferenceRecordId](#parentreferencerecordid)
- [ParentReferenceRecordObject](#parentreferencerecordobject)
- [ReactionDateTime](#reactiondatetime)

### CareObservationId

- **Field API Name:** `ssot__CareObservationId__c`
- **Data Type:** TEXT
- **Description:** The observation that provides additional information about the reaction.

### CausativeSubstanceCodeId

- **Field API Name:** `ssot__CausativeSubstanceCodeId__c`
- **Data Type:** TEXT
- **Description:** A material that causes a disease or pathological condition.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailsText

- **Field API Name:** `ssot__DetailsText__c`
- **Data Type:** TEXT
- **Description:** A description of the patient health reactioin.

### DiagnosisSeverityCode

- **Field API Name:** `ssot__DiagnosisSeverityCode__c`
- **Data Type:** TEXT
- **Description:** Standard descriptions for how acute a diagnosis is. Examples may include asymptomatic, symptoms controlled with therapy, and symptoms controlled with difficulty.

### ExposureRouteCodeId

- **Field API Name:** `ssot__ExposureRouteCodeId__c`
- **Data Type:** TEXT
- **Description:** The way people [or other living organisms] come into contact with a hazardous substance.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientHealthReaction record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSelfReported

- **Field API Name:** `ssot__IsSelfReported__c`
- **Data Type:** BOOLEAN
- **Description:** True if the patient has reported the reaction, vs observed in a clinical setting.

### KQ_CareObservationId

- **Field API Name:** `KQ_CareObservationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareObservationId

### KQ_CausativeSubstanceCodeId

- **Field API Name:** `KQ_CausativeSubstanceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CausativeSubstanceCodeId

### KQ_ExposureRouteCodeId

- **Field API Name:** `KQ_ExposureRouteCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExposureRouteCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManifestedSymptomId

- **Field API Name:** `KQ_ManifestedSymptomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManifestedSymptomId

### KQ_ParentReferenceRecordId

- **Field API Name:** `KQ_ParentReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentReferenceRecordId

### ManifestedSymptomId

- **Field API Name:** `ssot__ManifestedSymptomId__c`
- **Data Type:** TEXT
- **Description:** The display or disclosure of characteristic signs or symptoms of an illness.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Patient Health Reaction.

### OnsetDateTime

- **Field API Name:** `ssot__OnsetDateTime__c`
- **Data Type:** DATETIME
- **Description:** Time when symptom(s) started.

### ParentReferenceRecordId

- **Field API Name:** `ssot__ParentReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A clinical assessment of an allergy or intolerance; a propensity, or a potential risk to an individual, to have an adverse reaction on future exposure to the specified substance, or class of substance.

### ParentReferenceRecordObject

- **Field API Name:** `ssot__ParentReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the parent reference record field.

### ReactionDateTime

- **Field API Name:** `ssot__ReactionDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the reaction was observed.
