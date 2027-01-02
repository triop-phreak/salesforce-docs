---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61857c24ec8412c09b8279acefaef30c63fd1960bf820cc16b8150cf31b573c0
title: Case Related Issue DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caserelatedissuedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caserelatedissuedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b45be16a6490256a49ccebdfd4f2952085e6c619cbb9d18e83e107e7da11fa7
products:
  - Data 360
---
# Case Related Issue DMO

## Object Properties

**Object API Name:** `ssot__CaseRelatedIssue__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedIssueId** has a FOREIGNKEY relationship with the [Problem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemdmo-dmo.md) `Id` field.
- **RelatedIssueId** has a FOREIGNKEY relationship with the [Incident DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [CaseRelatedIssueNumber](#caserelatedissuenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_RelatedIssueId](#kq_relatedissueid)
- [RelatedIssueId](#relatedissueid)
- [RelatedIssueObject](#relatedissueobject)
- [RelationshipTypeName](#relationshiptypename)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** A relationship field that represents the case you're linking a Problem or Incident to.

### CaseRelatedIssueNumber

- **Field API Name:** `ssot__CaseRelatedIssueNumber__c`
- **Data Type:** TEXT
- **Description:** Case Related Issue Number.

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
- **Description:** Required. A unique, system-generated identifier for this CaseRelatedIssue record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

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
- **Description:** A polymorphic relationship field that represents a related Problem or Incident.

### RelatedIssueObject

- **Field API Name:** `ssot__RelatedIssueObject__c`
- **Data Type:** TEXT
- **Description:** The linked issue object name. For example, Problem, Incident.

### RelationshipTypeName

- **Field API Name:** `ssot__RelationshipTypeName__c`
- **Data Type:** TEXT
- **Description:** Reason of the association For example, Caused By, Fixed By.
