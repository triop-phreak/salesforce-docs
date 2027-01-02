---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af0091f2955c8b59b86757ab86cacee0321673b8d6ad9f4e2454f9da1dfe8482
title: Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-activitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9709aed944ede98a3d462f14c62cb7404fc1834fb7d6965d20ad8b9c9fb5878d
products:
  - Data 360
---
# Activity DMO

## Object Properties

**Object API Name:** `ssot__Activity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Id** has a FOREIGNKEY relationship with the [Calendar Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-calendareventdmo-dmo.md) `Id` field.
- **Id** has a FOREIGNKEY relationship with the [Voice Call DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voicecalldmo-dmo.md) `Id` field.
- **Id** has a FOREIGNKEY relationship with the [Email Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailmessagedmo-dmo.md) `Id` field.


## Fields

- [ActivityDateTime](#activitydatetime)
- [ActivityType](#activitytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SnippetText](#snippettext)
- [SubjectText](#subjecttext)

### ActivityDateTime

- **Field API Name:** `ssot__ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time (UTC) when the activity started.

### ActivityType

- **Field API Name:** `ssot__ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of the activity. Maximum size is 50 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record was created.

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
- **Description:** A unique, system-generated identifier for the Activity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SnippetText

- **Field API Name:** `ssot__SnippetText__c`
- **Data Type:** TEXT
- **Description:** An abbreviation of the body or description suitable for display in a list. For an email, the snippet can be the first part of the body of the message.

### SubjectText

- **Field API Name:** `ssot__SubjectText__c`
- **Data Type:** TEXT
- **Description:** The name of the activity record. For example, the SubjectText for a voice call is VC-00000001. Maximum size is 255 characters.
