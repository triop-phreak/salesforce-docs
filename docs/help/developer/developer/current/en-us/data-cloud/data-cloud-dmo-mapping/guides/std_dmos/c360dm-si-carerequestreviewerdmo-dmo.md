---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a0916afa8c6d959d8ea6e1d885c736f3ff3d1778bff3fe0604156acb1895251
title: Care Request Reviewer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestreviewerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestreviewerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3851a09643d7f0e471a279671df3a31fa2d824e640792316422a43405d2ce550
products:
  - Data 360
---
# Care Request Reviewer DMO

## Object Properties

**Object API Name:** `ssot__CareRequestReviewer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReviewerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **CareRequestReferenceId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.
- **CareRequestReferenceId** has a FOREIGNKEY relationship with the [Care Request Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestitemdmo-dmo.md) `Id` field.
- **CareRequestReferenceId** has a FOREIGNKEY relationship with the [Care Request Drug DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdrugdmo-dmo.md) `Id` field.
- **CareRequestReferenceId** has a FOREIGNKEY relationship with the [Care Request Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdiagnosisdmo-dmo.md) `Id` field.
- **CareRequestCaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ReviewerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [CareRequestCaseId](#carerequestcaseid)
- [CareRequestReferenceId](#carerequestreferenceid)
- [CareRequestReferenceObject](#carerequestreferenceobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareRequestCaseId](#kq_carerequestcaseid)
- [KQ_CareRequestReferenceId](#kq_carerequestreferenceid)
- [KQ_Id](#kq_id)
- [KQ_ReviewerId](#kq_reviewerid)
- [Name](#name)
- [RequestReviewStatus](#requestreviewstatus)
- [ReviewDateTime](#reviewdatetime)
- [ReviewerId](#reviewerid)
- [ReviewerNoteText](#reviewernotetext)
- [ReviewerObject](#reviewerobject)
- [ReviewerType](#reviewertype)

### CareRequestCaseId

- **Field API Name:** `ssot__CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** The case related to the care request.

### CareRequestReferenceId

- **Field API Name:** `ssot__CareRequestReferenceId__c`
- **Data Type:** TEXT
- **Description:** The care request, care request item, care request drug, or care diagnosis associated with the care request reviewer.

### CareRequestReferenceObject

- **Field API Name:** `ssot__CareRequestReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of Care Request Reference field record.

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
- **Description:** Required. A unique, system-generated identifier for this CareRequestReviewer record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareRequestCaseId

- **Field API Name:** `KQ_CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestCaseId

### KQ_CareRequestReferenceId

- **Field API Name:** `KQ_CareRequestReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestReferenceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReviewerId

- **Field API Name:** `KQ_ReviewerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReviewerId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name associated with the record.

### RequestReviewStatus

- **Field API Name:** `ssot__RequestReviewStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the care request. Possible values are: - Approved - Denied - In process The default value is Approved. Maximum size is 36 characters.

### ReviewDateTime

- **Field API Name:** `ssot__ReviewDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the care request was reviewed.

### ReviewerId

- **Field API Name:** `ssot__ReviewerId__c`
- **Data Type:** TEXT
- **Description:** The name of the user who reviewed the care request.

### ReviewerNoteText

- **Field API Name:** `ssot__ReviewerNoteText__c`
- **Data Type:** TEXT
- **Description:** The notes related to the review. Maximum size is 255 characters.

### ReviewerObject

- **Field API Name:** `ssot__ReviewerObject__c`
- **Data Type:** TEXT
- **Description:** The name of the user who reviewed the care request. This is a polymorphic relationship field.

### ReviewerType

- **Field API Name:** `ssot__ReviewerType__c`
- **Data Type:** TEXT
- **Description:** The type of the reviewer who reviewed the care request.
