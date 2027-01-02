---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bf1a227b5733fe04aa17d25d39f4708b4cf3e8b247a9f1200095f191af5f001
title: Presentation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae552b61020b4a90d1b9a3fe7125bbcaf477bfb3e22ec3aa1cba3afb957b0e5e
products:
  - Data 360
---
# Presentation DMO

## Object Properties

**Object API Name:** `ssot__Presentation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActivationDate](#activationdate)
- [CanSendByEmail](#cansendbyemail)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [DeactivationDate](#deactivationdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCustom](#iscustom)
- [IsDoubleTapZoomEnabled](#isdoubletapzoomenabled)
- [IsPinchZoomEnabled](#ispinchzoomenabled)
- [IsPresentationLocked](#ispresentationlocked)
- [IsTargeted](#istargeted)
- [KQ_Id](#kq_id)
- [PlayerGestureSectionSideType](#playergesturesectionsidetype)
- [PresentationStatus](#presentationstatus)
- [PublicDisclaimerContentName](#publicdisclaimercontentname)
- [PublicDisclaimerContentUrl](#publicdisclaimercontenturl)
- [ReactionSectionSideType](#reactionsectionsidetype)

### ActivationDate

- **Field API Name:** `ssot__ActivationDate__c`
- **Data Type:** DATEONLY
- **Description:** Represents start date when presentation is available for use.

### CanSendByEmail

- **Field API Name:** `ssot__CanSendByEmail__c`
- **Data Type:** BOOLEAN
- **Description:** Whether presentation can be sent by email.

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
- **Description:** Unique External ID which is used for data loading only.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeactivationDate

- **Field API Name:** `ssot__DeactivationDate__c`
- **Data Type:** DATEONLY
- **Description:** Represents end date after which presentation is unavailable for use.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Presentation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCustom

- **Field API Name:** `ssot__IsCustom__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is user created presentation.

### IsDoubleTapZoomEnabled

- **Field API Name:** `ssot__IsDoubleTapZoomEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the double tap zoom is enabled.

### IsPinchZoomEnabled

- **Field API Name:** `ssot__IsPinchZoomEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Whether pinch zoom for presentation enabled or not.

### IsPresentationLocked

- **Field API Name:** `ssot__IsPresentationLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Whether presentation record is locked by admin.

### IsTargeted

- **Field API Name:** `ssot__IsTargeted__c`
- **Data Type:** BOOLEAN
- **Description:** Define if presentation record is targeted by any Account.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PlayerGestureSectionSideType

- **Field API Name:** `ssot__PlayerGestureSectionSideType__c`
- **Data Type:** TEXT
- **Description:** The gesture that activates mobile player menu.

### PresentationStatus

- **Field API Name:** `ssot__PresentationStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates the status of Presentation Active or Inactive (Only active presentations can be distributed to users).

### PublicDisclaimerContentName

- **Field API Name:** `ssot__PublicDisclaimerContentName__c`
- **Data Type:** TEXT
- **Description:** Name of Public Content.

### PublicDisclaimerContentUrl

- **Field API Name:** `ssot__PublicDisclaimerContentUrl__c`
- **Data Type:** TEXT
- **Description:** URL of public content.

### ReactionSectionSideType

- **Field API Name:** `ssot__ReactionSectionSideType__c`
- **Data Type:** TEXT
- **Description:** Represents which side of the screen the content rating slide is shown for a presentation.
