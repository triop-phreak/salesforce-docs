---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7d31968469a28c59ec91fb4eede35c5673c153579c4e194a8133e8a97bcbe08
title: Course Offering Participation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingparticipationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingparticipationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4be3c1fe5944fbc8fe79c09920fc0b9c37b780da2084e68898e82a7fda21a909
products:
  - Data 360
---
# Course Offering Participation DMO

## Object Properties

**Object API Name:** `ssot__CourseOfferingParticipation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CourseOfferingParticipantId** has a FOREIGNKEY relationship with the [Course Offering Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingparticipantdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comments](#comments)
- [CourseOfferingParticipantId](#courseofferingparticipantid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGraded](#isgraded)
- [KQ_CourseOfferingParticipantId](#kq_courseofferingparticipantid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParticipationDate](#participationdate)
- [ParticipationType](#participationtype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comments

- **Field API Name:** `ssot__Comments__c`
- **Data Type:** TEXT
- **Description:** The comments on the participation.

### CourseOfferingParticipantId

- **Field API Name:** `ssot__CourseOfferingParticipantId__c`
- **Data Type:** TEXT
- **Description:** The course offering participant associated with the participation.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOfferingParticipation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGraded

- **Field API Name:** `ssot__IsGraded__c`
- **Data Type:** BOOLEAN
- **Description:** Whether or not the participation is graded.

### KQ_CourseOfferingParticipantId

- **Field API Name:** `KQ_CourseOfferingParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingParticipantId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Participation.

### ParticipationDate

- **Field API Name:** `ssot__ParticipationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the class participation took place.

### ParticipationType

- **Field API Name:** `ssot__ParticipationType__c`
- **Data Type:** TEXT
- **Description:** The type of the course offering participation.
