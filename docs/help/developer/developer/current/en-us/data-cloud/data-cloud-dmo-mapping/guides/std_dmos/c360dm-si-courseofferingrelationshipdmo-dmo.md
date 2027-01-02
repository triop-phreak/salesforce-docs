---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1af93e212395f31a300fed3eb8096af4a856e40dd466723cdad05e1e907abd76
title: Course Offering Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3be026f07cdd2ebcd30cd1337bcbb15e32cc944d50cba5df5703a245c53927ec
products:
  - Data 360
---
# Course Offering Relationship DMO

Represents a junction between the Course Offering and Related Course Offering objects.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CourseOfferingRelationship_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CourseOfferingId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.
- **LinkedCourseOfferingId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseOfferingId](#courseofferingid)
- [CourseOfferingRelationshipName](#courseofferingrelationshipname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CourseOfferingId](#kq_courseofferingid)
- [KQ_Id](#kq_id)
- [KQ_LinkedCourseOfferingId](#kq_linkedcourseofferingid)
- [LinkedCourseOfferingId](#linkedcourseofferingid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CourseOfferingId

- **Field API Name:** `CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The parent course offering related to the course offering relationship.

### CourseOfferingRelationshipName

- **Field API Name:** `CourseOfferingRelationshipName__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Relationship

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

### KQ_CourseOfferingId

- **Field API Name:** `KQ_CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LinkedCourseOfferingId

- **Field API Name:** `KQ_LinkedCourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LinkedCourseOfferingId

### LinkedCourseOfferingId

- **Field API Name:** `LinkedCourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The child course offering related to the course offering relationship.
