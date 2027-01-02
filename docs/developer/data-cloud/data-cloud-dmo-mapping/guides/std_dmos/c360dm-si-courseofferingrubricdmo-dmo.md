---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3e0bea1fe849761015accdbb2c77899d4c9bbff39588848fa6dafee88aeedd1
title: Course Offering Rubric DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingrubricdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingrubricdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ab100b325f0e521d21ef8e2f80dfe0abdd9c0bb582beafece61e919a184042c
products:
  - Data 360
---
# Course Offering Rubric DMO

## Object Properties

**Object API Name:** `ssot__CourseOfferingRubric__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CourseOfferingId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.


## Fields

- [ActivityType](#activitytype)
- [BestOfQuantity](#bestofquantity)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseOfferingId](#courseofferingid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InstancesQuantity](#instancesquantity)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CourseOfferingId](#kq_courseofferingid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [WeightingNumber](#weightingnumber)

### ActivityType

- **Field API Name:** `ssot__ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of activity for the course offering assessment template.

### BestOfQuantity

- **Field API Name:** `ssot__BestOfQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of instances of the component represented by this record in a term.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CourseOfferingId

- **Field API Name:** `ssot__CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The course offering associated with the course offering assessment template.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the course offering rubric.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOfferingRubric record. Maximum size is 15 characters.

### InstancesQuantity

- **Field API Name:** `ssot__InstancesQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of instances of the component represented by this record that are counted toward the final grade.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CourseOfferingId

- **Field API Name:** `KQ_CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Assessment Template.

### WeightingNumber

- **Field API Name:** `ssot__WeightingNumber__c`
- **Data Type:** DOUBLE
- **Description:** The weighting of the course offering assessment template, such as in percent.
