---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6541c2c1cc75d1f193150053824edf31a5660b23611bea4bf33eb45bbf09a77a
title: Presentation Page DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationpagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 970c744cde00434ad39f64c41036468836dba0506f9d4de2216bb6fcfb1f18d5
products:
  - Data 360
---
# Presentation Page DMO

## Object Properties

**Object API Name:** `ssot__PresentationPage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PresentationFileId** has a FOREIGNKEY relationship with the [Presentation Page DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpagedmo-dmo.md) `Id` field.


## Fields

- [ActivationDateTime](#activationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [DeactivationDateTime](#deactivationdatetime)
- [EmailTemplateId](#emailtemplateid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAdditionalContent](#isadditionalcontent)
- [IsMandatory](#ismandatory)
- [KQ_Id](#kq_id)
- [KQ_PresentationFileId](#kq_presentationfileid)
- [Name](#name)
- [PageNumber](#pagenumber)
- [PresentationFileId](#presentationfileid)
- [Status](#status)
- [Type](#type)

### ActivationDateTime

- **Field API Name:** `ssot__ActivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the presentation file was activated, allowing it to be available for use or display.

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

### DeactivationDateTime

- **Field API Name:** `ssot__DeactivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the presentation page was deactivated, making it no longer available for use or display.  This corresponds with a change in Status.

### EmailTemplateId

- **Field API Name:** `ssot__EmailTemplateId__c`
- **Data Type:** TEXT
- **Description:** A lookup field linking the presentation page to a specific email template. This template may be used for sending studies, statistics, or other relevant content associated with the current presentation page via email.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PresentationPage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAdditionalContent

- **Field API Name:** `ssot__IsAdditionalContent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the page is a PDF files which can be added to ZIP presentations and referenced by link from any presentation slide.

### IsMandatory

- **Field API Name:** `ssot__IsMandatory__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a specific page in the presentation must be shown.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PresentationFileId

- **Field API Name:** `KQ_PresentationFileId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PresentationFileId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the presentation page.

### PageNumber

- **Field API Name:** `ssot__PageNumber__c`
- **Data Type:** DOUBLE
- **Description:** The specific page number of the presentation.

### PresentationFileId

- **Field API Name:** `ssot__PresentationFileId__c`
- **Data Type:** TEXT
- **Description:** A reference to the associated presentation file stored in the system.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Whether the page is active, meaning it can be included and used in a presentation.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the content is in PDF or ZIP format.
