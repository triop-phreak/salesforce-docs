---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfc3d56755376241d127c4c898e5f7827ef92782283c6cb6fd96bfbf066f23a6
title: Learning Equivalency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningequivalencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningequivalencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c24ba5ae255db055143537527854eebc05dca19dc1cd1fbdbef15117c14fa36d
products:
  - Data 360
---
# Learning Equivalency DMO

Represents the details of the equivalency between external and internal learnings.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LearningEquivalency_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsPublished](#ispublished)
- [KQ_Id](#kq_id)
- [LearningEquivalencyName](#learningequivalencyname)
- [StartDate](#startdate)
- [Type](#type)

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the Learning Equivalency.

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

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until which the Learning Equivalency is effective.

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
- **Description:** Indicates whether the Learning Equivalency is active (true) or not (false).

### IsPublished

- **Field API Name:** `IsPublished__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the Learning Equivalency is published (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LearningEquivalencyName

- **Field API Name:** `LearningEquivalencyName__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Equivalency

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the Learning Equivalency is effective.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the Learning Equivalency.
