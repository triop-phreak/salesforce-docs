---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35a33194bdc62e4d5923ced2b5e9b7814d54efad55cf5748f4b1d8040acdcf0b
title: Learner Learning System Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerlearningsystemactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerlearningsystemactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3195ffda409639ef5543cec9c561779a6c85494296a3cc78e11eade1e1a9f192
products:
  - Data 360
---
# Learner Learning System Activity DMO

## Object Properties

**Object API Name:** `ssot__LearnerLearningSystemActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **LearningManagementSystemId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LMSId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [ActivityDateTime](#activitydatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LearningManagementSystemId](#kq_learningmanagementsystemid)
- [KQ_LMSId](#kq_lmsid)
- [LearnerActivityType](#learneractivitytype)
- [LearningManagementSystemId](#learningmanagementsystemid)
- [LMSId](#lmsid)
- [Name](#name)

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term associated with the activity.

### ActivityDateTime

- **Field API Name:** `ssot__ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date of the activity.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearnerLearningSystemActivity record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person associated with the activity.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LearningManagementSystemId

- **Field API Name:** `KQ_LearningManagementSystemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningManagementSystemId

### KQ_LMSId

- **Field API Name:** `KQ_LMSId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LMSId

### LearnerActivityType

- **Field API Name:** `ssot__LearnerActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of activity. Examples: Log In, Log Out, Resumption, Renewal, Timeout.

### LearningManagementSystemId

- **Field API Name:** `ssot__LearningManagementSystemId__c`
- **Data Type:** TEXT
- **Description:** The LMS associated with the activity.

### LMSId

- **Field API Name:** `ssot__LMSId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the learner LMS activity.
