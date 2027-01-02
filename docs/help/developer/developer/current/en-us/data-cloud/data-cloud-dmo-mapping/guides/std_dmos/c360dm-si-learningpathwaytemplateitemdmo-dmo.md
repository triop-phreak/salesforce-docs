---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56c5c2fccb830717e876e623587cfeb25367e28476345c31c1267b7a3bb86949
title: Learning Pathway Template Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningpathwaytemplateitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningpathwaytemplateitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da8ac718207622344c4b511bdd2690125f33f16c250d6b6245e560c725428258
products:
  - Data 360
---
# Learning Pathway Template Item DMO

## Object Properties

**Object API Name:** `ssot__LearningPathwayTemplateItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningProgramPlanRequirementId** has a FOREIGNKEY relationship with the [Learning Program Plan Requirement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplanrqmtdmo-dmo.md) `Id` field.
- **LearningPathwayTemplateId** has a FOREIGNKEY relationship with the [Learning Pathway Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningpathwaytemplatedmo-dmo.md) `Id` field.
- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearningId](#kq_learningid)
- [KQ_LearningPathwayTemplateId](#kq_learningpathwaytemplateid)
- [KQ_LearningProgramPlanRequirementId](#kq_learningprogramplanrequirementid)
- [LearningId](#learningid)
- [LearningPathwayTemplateId](#learningpathwaytemplateid)
- [LearningProgramPlanRequirementId](#learningprogramplanrequirementid)
- [Name](#name)
- [Season](#season)
- [SequenceNumber](#sequencenumber)
- [Type](#type)
- [Year](#year)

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
- **Description:** The allocated length of time for the Learning Pathway Template Item.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for the duration.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningPathwayTemplateItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningId

- **Field API Name:** `KQ_LearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningId

### KQ_LearningPathwayTemplateId

- **Field API Name:** `KQ_LearningPathwayTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningPathwayTemplateId

### KQ_LearningProgramPlanRequirementId

- **Field API Name:** `KQ_LearningProgramPlanRequirementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramPlanRequirementId

### LearningId

- **Field API Name:** `ssot__LearningId__c`
- **Data Type:** TEXT
- **Description:** The Learning associated with the Learning Pathway Template Item.

### LearningPathwayTemplateId

- **Field API Name:** `ssot__LearningPathwayTemplateId__c`
- **Data Type:** TEXT
- **Description:** The Learning Pathway Template that contains the Learning Pathway Template Item.

### LearningProgramPlanRequirementId

- **Field API Name:** `ssot__LearningProgramPlanRequirementId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program Plan Requirement that's fulfilled by the Learning Pathway Template Item.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Pathway Template Item.

### Season

- **Field API Name:** `ssot__Season__c`
- **Data Type:** TEXT
- **Description:** The season in which the Learning Pathway Template Item is taken.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The display position of the Learning Pathway Template Item.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of Learning Pathway Template Item.

### Year

- **Field API Name:** `ssot__Year__c`
- **Data Type:** TEXT
- **Description:** The year in which the Learning Pathway Template Item is taken.
