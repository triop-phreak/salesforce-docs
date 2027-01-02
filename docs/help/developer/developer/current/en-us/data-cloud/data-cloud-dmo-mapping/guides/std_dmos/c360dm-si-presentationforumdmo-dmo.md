---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2229d4166e0cedc05232de4cf865132959f301c5189f37cec129e3213b3b78d2
title: Presentation Forum DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationforumdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationforumdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81cab5d71c6161636000211c23807e289e6a6d6fb21b0a6be004cad96e35c00e
products:
  - Data 360
---
# Presentation Forum DMO

## Object Properties

**Object API Name:** `ssot__PresentationForum__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ForumReferenceId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ForumReferenceId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [ForumReferenceId](#forumreferenceid)
- [ForumReferenceObject](#forumreferenceobject)
- [GeolocationDateTime](#geolocationdatetime)
- [GeolocationLatitude](#geolocationlatitude)
- [GeolocationLongitude](#geolocationlongitude)
- [GeolocationMissingReasonText](#geolocationmissingreasontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ForumReferenceId](#kq_forumreferenceid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PresentationId](#presentationid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForumReferenceId

- **Field API Name:** `ssot__ForumReferenceId__c`
- **Data Type:** TEXT
- **Description:** A reference to either the Provider Visit or Meeting object, representing the forum in which the presentation was delivered.

### ForumReferenceObject

- **Field API Name:** `ssot__ForumReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the forum reference record object.

### GeolocationDateTime

- **Field API Name:** `ssot__GeolocationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the location was last successfully acquired.

### GeolocationLatitude

- **Field API Name:** `ssot__GeolocationLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Captures the geographical location where the presentation was opened.

### GeolocationLongitude

- **Field API Name:** `ssot__GeolocationLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Captures the geographical location where the presentation was opened.

### GeolocationMissingReasonText

- **Field API Name:** `ssot__GeolocationMissingReasonText__c`
- **Data Type:** TEXT
- **Description:** Specifies why the location could not be retrieved, with possible reasons including device restrictions, user restrictions, offline mode, or bad data.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PresentationForum record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ForumReferenceId

- **Field API Name:** `KQ_ForumReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ForumReferenceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the presentation forum record.

### PresentationId

- **Field API Name:** `ssot__PresentationId__c`
- **Data Type:** TEXT
- **Description:** Indicates the reference to the presentation.
