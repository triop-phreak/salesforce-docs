---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78bdbfb75866fe7cafa14c5ab843ee9f11f9dbfa6879487c2bfcac6ea2cc8dff
title: Change Request Related Issue DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-changerequestrelatedissuedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-changerequestrelatedissuedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6e3ad098833cd4197439091582e00138ca71ef55e66a20aac46f38822e82170
products:
  - Data 360
---
# Change Request Related Issue DMO

## Object Properties

**Object API Name:** `ssot__ChangeRequestRelatedIssue__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedIssueId** has a FOREIGNKEY relationship with the [Problem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemdmo-dmo.md) `Id` field.
- **RelatedIssueId** has a FOREIGNKEY relationship with the [Incident DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentdmo-dmo.md) `Id` field.
- **RelatedIssueId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ChangeRequestId** has a FOREIGNKEY relationship with the [Change Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-changerequestdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeRequestId](#changerequestid)
- [ChangeRequestRelatedIssueNumber](#changerequestrelatedissuenumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChangeRequestId](#kq_changerequestid)
- [KQ_Id](#kq_id)
- [KQ_RelatedIssueId](#kq_relatedissueid)
- [RelatedIssueId](#relatedissueid)
- [RelatedIssueObject](#relatedissueobject)
- [RelationshipTypeName](#relationshiptypename)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeRequestId

- **Field API Name:** `ssot__ChangeRequestId__c`
- **Data Type:** TEXT
- **Description:** The ChangeRequest ID that's linked to the Problem or Incident.

### ChangeRequestRelatedIssueNumber

- **Field API Name:** `ssot__ChangeRequestRelatedIssueNumber__c`
- **Data Type:** TEXT
- **Description:** A description of the change request as it relates to the problem or incident.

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
- **Description:** Required. A unique, system-generated identifier for this ChangeRequestRelatedIssue record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChangeRequestId

- **Field API Name:** `KQ_ChangeRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChangeRequestId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedIssueId

- **Field API Name:** `KQ_RelatedIssueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedIssueId

### RelatedIssueId

- **Field API Name:** `ssot__RelatedIssueId__c`
- **Data Type:** TEXT
- **Description:** A polymorphic relationship field that represents the related Problem or Incident.

### RelatedIssueObject

- **Field API Name:** `ssot__RelatedIssueObject__c`
- **Data Type:** TEXT
- **Description:** The name of the related object type. Possible values are: - Incident - Problem

### RelationshipTypeName

- **Field API Name:** `ssot__RelationshipTypeName__c`
- **Data Type:** TEXT
- **Description:** The relation between the ChangeRequest and the Incident or Problem records. Possible values are: - Caused By - Fixed By The default value is Caused By. Maximum size is 255 characters.
