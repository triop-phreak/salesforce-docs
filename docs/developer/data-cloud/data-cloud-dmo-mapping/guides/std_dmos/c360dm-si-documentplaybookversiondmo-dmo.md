---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9664431736639f71f20dccc8fa62db4296fe419503a2bfeb52227f13a6ef5cee
title: Document Playbook Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-documentplaybookversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentplaybookversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea4c4eddbea552e6989acb52d79b337e4985a0bed410bb38511953ddea459b83
products:
  - Data 360
---
# Document Playbook Version DMO

Represents a specific version of a document playbook, with its own status and version number.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DocumentPlaybookVersion_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DocumentPlaybookId** has a FOREIGNKEY relationship with the [Document Playbook DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentplaybookdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DocumentPlaybookId](#documentplaybookid)
- [DocumentPlaybookVersionName](#documentplaybookversionname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DocumentPlaybookId](#kq_documentplaybookid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [Status](#status)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** The currency code for the record.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the data source.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the object in the data source.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Additional details about the document playbook version.

### DocumentPlaybookId

- **Field API Name:** `DocumentPlaybookId__c`
- **Data Type:** TEXT
- **Description:** The ID of the document playbook associated with the document playbook version.

### DocumentPlaybookVersionName

- **Field API Name:** `DocumentPlaybookVersionName__c`
- **Data Type:** TEXT
- **Description:** The name of the document playbook version.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The internal organization identifier.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DocumentPlaybookId

- **Field API Name:** `KQ_DocumentPlaybookId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DocumentPlaybookId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the document playbook version.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The version of the document playbook.
