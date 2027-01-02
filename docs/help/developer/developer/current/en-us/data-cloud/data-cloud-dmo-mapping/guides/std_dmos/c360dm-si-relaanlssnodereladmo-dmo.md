---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7b0bceec9440c148e6be9dc774f184c9a52cf5695d6e9fc7cbc2ddd252fc9c5
title: Rela Anlss Node Rela DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-relaanlssnodereladmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlssnodereladmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2b0cc7d095750387f99200ab4d9fa9f0469e9185c02cb968fe395da5fc1cf55
products:
  - Data 360
---
# Rela Anlss Node Rela DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RelaAnlssNodeRela_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelationshipAnalysisId** has a FOREIGNKEY relationship with the [Relationship Analysis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relationshipanalysisdmo-dmo.md) `Id` field.
- **PredecessorNodeId** has a FOREIGNKEY relationship with the [Rela Anlss Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlssnodedmo-dmo.md) `Id` field.
- **SuccessorNodeId** has a FOREIGNKEY relationship with the [Rela Anlss Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlssnodedmo-dmo.md) `Id` field.
- **ReviewedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ActionabilityScoreNbr](#actionabilityscorenbr)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PredecessorNodeId](#kq_predecessornodeid)
- [KQ_RelationshipAnalysisId](#kq_relationshipanalysisid)
- [KQ_ReviewedById](#kq_reviewedbyid)
- [KQ_SuccessorNodeId](#kq_successornodeid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [NotesTxt](#notestxt)
- [PredecessorNodeId](#predecessornodeid)
- [PredicateTxt](#predicatetxt)
- [RelationshipAnalysisId](#relationshipanalysisid)
- [RelationshipCategoryTxt](#relationshipcategorytxt)
- [RelationshipName](#relationshipname)
- [RelationshipStrengthNbr](#relationshipstrengthnbr)
- [RelationshipSummaryTxt](#relationshipsummarytxt)
- [ReviewedById](#reviewedbyid)
- [Status](#status)
- [SuccessorNodeId](#successornodeid)
- [ValidityScoreNbr](#validityscorenbr)

### ActionabilityScoreNbr

- **Field API Name:** `ActionabilityScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The actionability score indicating whether the seller can act on the insight.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RelaAnlssNodeRela record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PredecessorNodeId

- **Field API Name:** `KQ_PredecessorNodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PredecessorNodeId

### KQ_RelationshipAnalysisId

- **Field API Name:** `KQ_RelationshipAnalysisId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelationshipAnalysisId

### KQ_ReviewedById

- **Field API Name:** `KQ_ReviewedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReviewedById

### KQ_SuccessorNodeId

- **Field API Name:** `KQ_SuccessorNodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SuccessorNodeId

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the relationship node relation record.

### NotesTxt

- **Field API Name:** `NotesTxt__c`
- **Data Type:** TEXT
- **Description:** The user notes associated with the insight.

### PredecessorNodeId

- **Field API Name:** `PredecessorNodeId__c`
- **Data Type:** TEXT
- **Description:** The predecessor node in the relationship graph.

### PredicateTxt

- **Field API Name:** `PredicateTxt__c`
- **Data Type:** TEXT
- **Description:** The predicate associated with the relationship.

### RelationshipAnalysisId

- **Field API Name:** `RelationshipAnalysisId__c`
- **Data Type:** TEXT
- **Description:** The relationship analysis job run associated with the record.

### RelationshipCategoryTxt

- **Field API Name:** `RelationshipCategoryTxt__c`
- **Data Type:** TEXT
- **Description:** Identifies the primary category assigned to the relationship.

### RelationshipName

- **Field API Name:** `RelationshipName__c`
- **Data Type:** TEXT
- **Description:** The name of the relationship between two nodes, such as works at or knows.

### RelationshipStrengthNbr

- **Field API Name:** `RelationshipStrengthNbr__c`
- **Data Type:** DOUBLE
- **Description:** The strength of the relationship, ranging from 0 to 1.

### RelationshipSummaryTxt

- **Field API Name:** `RelationshipSummaryTxt__c`
- **Data Type:** TEXT
- **Description:** The summary of the relationship.

### ReviewedById

- **Field API Name:** `ReviewedById__c`
- **Data Type:** TEXT
- **Description:** Identifies the user who reviewed the request and made the decision (confirmation or rejection) of the relationship.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the insight, such as Active, Confirmed, or Rejected.

### SuccessorNodeId

- **Field API Name:** `SuccessorNodeId__c`
- **Data Type:** TEXT
- **Description:** The successor node in the relationship graph.

### ValidityScoreNbr

- **Field API Name:** `ValidityScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The validity score indicating confidence that the relationship is real.
