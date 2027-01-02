---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18b87bde592a02ff4d9157f846bde426963ddcb48c7e9ddb97f2df38e071423e
title: Assessment Task Content Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmenttaskcontentdocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmenttaskcontentdocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ce16caeded3b602e8ff71eba81bbab0c29fef5839b32b9e19caaa8560b1cbe
products:
  - Data 360
---
# Assessment Task Content Document DMO

## Object Properties

**Object API Name:** `ssot__AssessmentTaskContentDocument__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentContextId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Referral DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referraldmo-dmo.md) `Id` field.
- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.
- **ContentContextId** has a FOREIGNKEY relationship with the [Complaint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintdmo-dmo.md) `Id` field.


## Fields

- [AssessmentTaskId](#assessmenttaskid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentContextId](#contentcontextid)
- [ContentContextObject](#contentcontextobject)
- [ContentDocumentId](#contentdocumentid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentContextId](#kq_contentcontextid)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AssessmentTaskId

- **Field API Name:** `ssot__AssessmentTaskId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent assessment task.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentContextId

- **Field API Name:** `ssot__ContentContextId__c`
- **Data Type:** TEXT
- **Description:** Context object to which this content is related to.

### ContentContextObject

- **Field API Name:** `ssot__ContentContextObject__c`
- **Data Type:** TEXT
- **Description:** Name of the context object. For example, Visit;Application;Complaint;Case;PartyBusinessLicense;Claim;Referral;Asset.

### ContentDocumentId

- **Field API Name:** `ssot__ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related content document.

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
- **Description:** Required. A unique, system-generated identifier for this AssessmentTaskContentDocument record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContentContextId

- **Field API Name:** `KQ_ContentContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentContextId

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the assessment task content document.
