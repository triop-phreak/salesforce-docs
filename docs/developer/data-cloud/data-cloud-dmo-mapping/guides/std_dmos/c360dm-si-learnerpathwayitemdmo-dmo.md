---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ed4b717223279e8859e4b62f8a19d73b587a131da05aa43177652bd80344580
title: Learner Pathway Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerpathwayitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerpathwayitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20eade61b6fca4c464cd742cc5b53462ab4ad3311e5013ac5cd06131da593e10
products:
  - Data 360
---
# Learner Pathway Item DMO

## Object Properties

**Object API Name:** `ssot__LearnerPathwayItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningPathwayTemplateItemId** has a FOREIGNKEY relationship with the [Learning Pathway Template Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningpathwaytemplateitemdmo-dmo.md) `Id` field.
- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **LearnerProgramRequirementId** has a FOREIGNKEY relationship with the [Learner Program Requirement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprogramrequirementdmo-dmo.md) `Id` field.
- **LearnerPathwayId** has a FOREIGNKEY relationship with the [Learner Pathway DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerpathwaydmo-dmo.md) `Id` field.
- **AcademicSessionId** has a FOREIGNKEY relationship with the [Academic Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicsessiondmo-dmo.md) `Id` field.


## Fields

- [AcademicSessionId](#academicsessionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicSessionId](#kq_academicsessionid)
- [KQ_Id](#kq_id)
- [KQ_LearnerPathwayId](#kq_learnerpathwayid)
- [KQ_LearnerProgramRequirementId](#kq_learnerprogramrequirementid)
- [KQ_LearningId](#kq_learningid)
- [KQ_LearningPathwayTemplateItemId](#kq_learningpathwaytemplateitemid)
- [LearnerPathwayId](#learnerpathwayid)
- [LearnerProgramRequirementId](#learnerprogramrequirementid)
- [LearningId](#learningid)
- [LearningPathwayTemplateItemId](#learningpathwaytemplateitemid)
- [Name](#name)
- [Season](#season)
- [SequenceNumber](#sequencenumber)
- [Type](#type)
- [Year](#year)

### AcademicSessionId

- **Field API Name:** `ssot__AcademicSessionId__c`
- **Data Type:** TEXT
- **Description:** The Academic Session in which the Learner Pathway Item is taken.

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

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for the Learner Pathway Item.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for the duration.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearnerPathwayItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicSessionId

- **Field API Name:** `KQ_AcademicSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicSessionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerPathwayId

- **Field API Name:** `KQ_LearnerPathwayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerPathwayId

### KQ_LearnerProgramRequirementId

- **Field API Name:** `KQ_LearnerProgramRequirementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerProgramRequirementId

### KQ_LearningId

- **Field API Name:** `KQ_LearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningId

### KQ_LearningPathwayTemplateItemId

- **Field API Name:** `KQ_LearningPathwayTemplateItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningPathwayTemplateItemId

### LearnerPathwayId

- **Field API Name:** `ssot__LearnerPathwayId__c`
- **Data Type:** TEXT
- **Description:** The Learner Pathway that contains the Learner Pathway Item.

### LearnerProgramRequirementId

- **Field API Name:** `ssot__LearnerProgramRequirementId__c`
- **Data Type:** TEXT
- **Description:** The Learner Program Requirement that the Learner Pathway Item satisfies.

### LearningId

- **Field API Name:** `ssot__LearningId__c`
- **Data Type:** TEXT
- **Description:** The Learning associated with the Learner Pathway Item.

### LearningPathwayTemplateItemId

- **Field API Name:** `ssot__LearningPathwayTemplateItemId__c`
- **Data Type:** TEXT
- **Description:** The Learning Pathway Template Item from which the Learner Pathway Item was created.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learner Pathway Item.

### Season

- **Field API Name:** `ssot__Season__c`
- **Data Type:** TEXT
- **Description:** The season in which the Learner Pathway Item is taken.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The display position of the Learner Pathway Item.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of Learner Pathway Item.

### Year

- **Field API Name:** `ssot__Year__c`
- **Data Type:** TEXT
- **Description:** The year in which the Learner Pathway Item is taken.
