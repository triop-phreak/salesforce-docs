---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0c691644cb1a56d87f07da3e543c0455c67f1dc6e1fafd31cfbfeb9cff550b9
title: Issue Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-issuerelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-issuerelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dd39b5aa0b7460b2b854a61ba4d75231b08995291e3c73139debd00d0961cf0
products:
  - Data 360
---
# Issue Relationship DMO

## Object Properties

**Object API Name:** `ssot__IssueRelationship__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedIssueId** has a FOREIGNKEY relationship with the [Incident DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentdmo-dmo.md) `Id` field.
- **IssueId** has a FOREIGNKEY relationship with the [Problem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemdmo-dmo.md) `Id` field.
- **IssueId** has a FOREIGNKEY relationship with the [Incident DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentdmo-dmo.md) `Id` field.
- **RelatedIssueId** has a FOREIGNKEY relationship with the [Problem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssueId](#issueid)
- [IssueObject](#issueobject)
- [IssueRelationshipNumber](#issuerelationshipnumber)
- [KQ_Id](#kq_id)
- [KQ_IssueId](#kq_issueid)
- [KQ_RelatedIssueId](#kq_relatedissueid)
- [RelatedIssueId](#relatedissueid)
- [RelatedIssueObject](#relatedissueobject)
- [RelationshipTypeName](#relationshiptypename)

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
- **Description:** Required. A unique, system-generated identifier for this IssueRelationship record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssueId

- **Field API Name:** `ssot__IssueId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related IssueRelationships record. This field is a polymorphic relationship field. Maximum size is 15 characters.

### IssueObject

- **Field API Name:** `ssot__IssueObject__c`
- **Data Type:** TEXT
- **Description:** The issue object name.

### IssueRelationshipNumber

- **Field API Name:** `ssot__IssueRelationshipNumber__c`
- **Data Type:** TEXT
- **Description:** The auto-generated ID of the incident that's related to the problem.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssueId

- **Field API Name:** `KQ_IssueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssueId

### KQ_RelatedIssueId

- **Field API Name:** `KQ_RelatedIssueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedIssueId

### RelatedIssueId

- **Field API Name:** `ssot__RelatedIssueId__c`
- **Data Type:** TEXT
- **Description:** A reference to the related Problem or Incident. This field is a polymorphic relationship field. Maximum size is 15 characters.

### RelatedIssueObject

- **Field API Name:** `ssot__RelatedIssueObject__c`
- **Data Type:** TEXT
- **Description:** The object type of the related entity. Possible values are: - Incident - Problem.

### RelationshipTypeName

- **Field API Name:** `ssot__RelationshipTypeName__c`
- **Data Type:** TEXT
- **Description:** Shows how the Problem and Incident records relate to each other. Possible values are: - Caused By - Similar The default value is Caused By. Maximum size is 255 characters.
