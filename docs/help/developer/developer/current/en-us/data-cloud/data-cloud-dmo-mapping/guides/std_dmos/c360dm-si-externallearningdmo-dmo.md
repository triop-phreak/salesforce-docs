---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54e689568d7f2f519128e3adf303a4da8e9764dbe27b7677098ff959d420cb47
title: External Learning DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-externallearningdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-externallearningdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92605355975f9cf99e8b7bfbe84e9046f63fdd317477f709800bdeaa774f8d28
products:
  - Data 360
---
# External Learning DMO

Represents information that defines a training that is made available by an external provider as a course, program, or on-site experience, for a contact.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ExternalLearning_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **ProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [ExternalLearningCode](#externallearningcode)
- [ExternalLearningDescription](#externallearningdescription)
- [ExternalLearningName](#externallearningname)
- [FieldOfStudy](#fieldofstudy)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_LearningId](#kq_learningid)
- [KQ_ProviderId](#kq_providerid)
- [LearningId](#learningid)
- [ProviderId](#providerid)
- [Status](#status)
- [Type](#type)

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

### DurationNumber

- **Field API Name:** `DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The duration of the External Learning.

### DurationUnit

- **Field API Name:** `DurationUnit__c`
- **Data Type:** TEXT
- **Description:** Specifies the duration unit of the External Learning.

### ExternalLearningCode

- **Field API Name:** `ExternalLearningCode__c`
- **Data Type:** TEXT
- **Description:** The identifier of the External Learning.

### ExternalLearningDescription

- **Field API Name:** `ExternalLearningDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the External Learning.

### ExternalLearningName

- **Field API Name:** `ExternalLearningName__c`
- **Data Type:** TEXT
- **Description:** The name of the External Learning

### FieldOfStudy

- **Field API Name:** `FieldOfStudy__c`
- **Data Type:** TEXT
- **Description:** Specifies the field of study for the External Learning.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the External Learning is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningId

- **Field API Name:** `KQ_LearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningId

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### LearningId

- **Field API Name:** `LearningId__c`
- **Data Type:** TEXT
- **Description:** The parent Learning related to the External Learning.

### ProviderId

- **Field API Name:** `ProviderId__c`
- **Data Type:** TEXT
- **Description:** The educational institution related to the External Learning.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the transfer status of the External Learning.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the External Learning.
