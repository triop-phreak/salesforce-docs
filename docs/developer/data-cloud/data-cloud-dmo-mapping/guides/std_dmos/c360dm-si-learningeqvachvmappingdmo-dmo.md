---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ed08f8cc25709e432bd4c2076846f049e6e199d1fc877e001d2202db43114ad
title: Learning Eqv Achv Mapping DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningeqvachvmappingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningeqvachvmappingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccf3f44d00e96b5cd762df3fe9f82f87c098e20cbf02e7daaef19017edab2b2f
products:
  - Data 360
---
# Learning Eqv Achv Mapping DMO

Represents the mapping between a learning equivalency, internal achievement group, and external achievement group.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LearningEqvAchvMapping_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningEquivalencyId** has a FOREIGNKEY relationship with the [Learning Equivalency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningequivalencydmo-dmo.md) `Id` field.
- **SourceId** has a FOREIGNKEY relationship with the [Learning Achievement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningachievementdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Learning Achievement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningachievementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearningEquivalencyId](#kq_learningequivalencyid)
- [KQ_SourceId](#kq_sourceid)
- [KQ_TargetId](#kq_targetid)
- [LearningEquivalencyId](#learningequivalencyid)
- [LearningEqvAchvMappingName](#learningeqvachvmappingname)
- [SourceId](#sourceid)
- [TargetId](#targetid)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningEquivalencyId

- **Field API Name:** `KQ_LearningEquivalencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningEquivalencyId

### KQ_SourceId

- **Field API Name:** `KQ_SourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceId

### KQ_TargetId

- **Field API Name:** `KQ_TargetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TargetId

### LearningEquivalencyId

- **Field API Name:** `LearningEquivalencyId__c`
- **Data Type:** TEXT
- **Description:** The parent Learning Equivalency related to the Learning Equivalency Achievement Mapping.

### LearningEqvAchvMappingName

- **Field API Name:** `LearningEqvAchvMappingName__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Equivalency Achievement Mapping

### SourceId

- **Field API Name:** `SourceId__c`
- **Data Type:** TEXT
- **Description:** The source Learning Achievement related to the Learning Equivalency Achievement Mapping.

### TargetId

- **Field API Name:** `TargetId__c`
- **Data Type:** TEXT
- **Description:** The target Learning Achievement related to the Learning Equivalency Achievement Mapping.
