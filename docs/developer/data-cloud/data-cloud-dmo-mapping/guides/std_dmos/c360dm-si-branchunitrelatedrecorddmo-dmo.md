---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78029fce14b27d643fcb1d3fd28f11467ba0a16baba9e230af63dbd692e33b62
title: Branch Unit Related Record DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-branchunitrelatedrecorddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-branchunitrelatedrecorddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1905cb32f4f74240618d65f26bafe2cde919c9b0257bc4d92e35c55b8ced8f4
products:
  - Data 360
---
# Branch Unit Related Record DMO

## Object Properties

**Object API Name:** `ssot__BranchUnitRelatedRecord__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [BranchRelationReason](#branchrelationreason)
- [BranchUnitId](#branchunitid)
- [BusinessUnitMemberId](#businessunitmemberid)
- [BusinessUnitMemberObject](#businessunitmemberobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [Name](#name)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### BranchRelationReason

- **Field API Name:** `ssot__BranchRelationReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the branch relation.

### BranchUnitId

- **Field API Name:** `ssot__BranchUnitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BusinessUnitMemberId

- **Field API Name:** `ssot__BusinessUnitMemberId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BusinessUnitMemberObject

- **Field API Name:** `ssot__BusinessUnitMemberObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business unit member object.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the comment text.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### RelatedRecordId

- **Field API Name:** `ssot__RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedRecordObject

- **Field API Name:** `ssot__RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related record object.
