---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa04911322d68251e7027ab0be74f31c4f6cb2579d1d31030dfe8fde97df992b
title: Email Template Snapshot DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailtemplatesnapshotdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatesnapshotdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78c6de525803ea63379a0422a4c44e29083cf1e540058ad33bdcdb84a8044b2
products:
  - Data 360
---
# Email Template Snapshot DMO

It stores the different versions of an email template, for tracking purposes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmailTemplateSnapshot_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EmailTemplateId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.


## Fields

- [ActivatedDate](#activateddate)
- [CalendarFileDescription](#calendarfiledescription)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeactivatedDate](#deactivateddate)
- [EmailBodyText](#emailbodytext)
- [EmailSubjectText](#emailsubjecttext)
- [EmailTemplateId](#emailtemplateid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EmailTemplateId](#kq_emailtemplateid)
- [KQ_Id](#kq_id)
- [Language](#language)
- [Status](#status)
- [VersionNumber](#versionnumber)

### ActivatedDate

- **Field API Name:** `ActivatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the template version was activated. Template version becomes active immediately after uploading.

### CalendarFileDescription

- **Field API Name:** `CalendarFileDescription__c`
- **Data Type:** TEXT
- **Description:** Description of ICS file to be sent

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

### DeactivatedDate

- **Field API Name:** `DeactivatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the template version was deactivated. Template version becomes inactive when a new version was uploaded.

### EmailBodyText

- **Field API Name:** `EmailBodyText__c`
- **Data Type:** TEXT
- **Description:** Body of email template to be sent.

Content from index.html file from template zip file will be set to InvitationBody field. Same will be used as body of the email.

### EmailSubjectText

- **Field API Name:** `EmailSubjectText__c`
- **Data Type:** TEXT
- **Description:** Email Subject

### EmailTemplateId

- **Field API Name:** `EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** Reference to parent EmailTemplate

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this Email Template Snapshot record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EmailTemplateId

- **Field API Name:** `KQ_EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailTemplateId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Language

- **Field API Name:** `Language__c`
- **Data Type:** TEXT
- **Description:** Languages this Email Template Snapshot supports

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Determines if Email Template Version is active or inactive.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** A version of an Email Template.
