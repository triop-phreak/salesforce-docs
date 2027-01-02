---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bc038f30a4844bdd10a0b8907b853d766ca0963edecf83f753de16ddc9b7713
title: Learner Campus Spaces Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnercampusspacesactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnercampusspacesactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dabdba0f349e8de488d97abb585d9dd54681eb581d75a2b726efaefec7c63405
products:
  - Data 360
---
# Learner Campus Spaces Activity DMO

## Object Properties

**Object API Name:** `ssot__LearnerCampusSpacesActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [ActivityDateTime](#activitydatetime)
- [ActivityType](#activitytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LocationId](#kq_locationid)
- [LocationId](#locationid)
- [LocationName](#locationname)
- [LoginMethod](#loginmethod)
- [Name](#name)

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term when the campus activity took place.

### ActivityDateTime

- **Field API Name:** `ssot__ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the campus activity.

### ActivityType

- **Field API Name:** `ssot__ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of activity that the person engaged in. Examples: Library, Recreational, Fitness.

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
- **Description:** Required. A unique, system-generated identifier for this LearnerCampusSpacesActivity record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person who engaged in the campus activity.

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

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The campus activity's location ID.

### LocationName

- **Field API Name:** `ssot__LocationName__c`
- **Data Type:** TEXT
- **Description:** The campus activity's location.

### LoginMethod

- **Field API Name:** `ssot__LoginMethod__c`
- **Data Type:** TEXT
- **Description:** The login method for the campus activity. Examples: Badge Swipe, Online.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to a campus activity.
