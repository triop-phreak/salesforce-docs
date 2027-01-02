---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4f5f3edfb226d68a4fe3b69680a47c31523f4405c78f7cfcd2c15611f0e1c90
title: Rela Anlss Node DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-relaanlssnodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlssnodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feb864eeaca3e58ae3d09a5bd54410388444150ba9aa05eb7bef68380c4abd09
products:
  - Data 360
---
# Rela Anlss Node DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RelaAnlssNode_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelationshipAnalysisId** has a FOREIGNKEY relationship with the [Relationship Analysis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relationshipanalysisdmo-dmo.md) `Id` field.
- **ReviewedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInfoTxt](#additionalinfotxt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConfidenceScoreNbr](#confidencescorenbr)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelationshipAnalysisId](#kq_relationshipanalysisid)
- [KQ_ReviewedById](#kq_reviewedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [NodeName](#nodename)
- [ReferenceObject](#referenceobject)
- [ReferenceRecordIdentifier](#referencerecordidentifier)
- [RelationshipAnalysisId](#relationshipanalysisid)
- [ReviewedById](#reviewedbyid)
- [Status](#status)

### AdditionalInfoTxt

- **Field API Name:** `AdditionalInfoTxt__c`
- **Data Type:** TEXT
- **Description:** The additional attributes used by prompts or the UI, such as title, domain, and aliases.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConfidenceScoreNbr

- **Field API Name:** `ConfidenceScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The confidence score, ranging from 0 to 1.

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
- **Description:** Required. A unique, system-generated identifier for this RelaAnlssNode record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelationshipAnalysisId

- **Field API Name:** `KQ_RelationshipAnalysisId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelationshipAnalysisId

### KQ_ReviewedById

- **Field API Name:** `KQ_ReviewedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReviewedById

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### NodeName

- **Field API Name:** `NodeName__c`
- **Data Type:** TEXT
- **Description:** The display name of the person or organization.

### ReferenceObject

- **Field API Name:** `ReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The type of the reference object, such as Contact or Account.

### ReferenceRecordIdentifier

- **Field API Name:** `ReferenceRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the reference record.

### RelationshipAnalysisId

- **Field API Name:** `RelationshipAnalysisId__c`
- **Data Type:** TEXT
- **Description:** The relationship analysis associated with the record.

### ReviewedById

- **Field API Name:** `ReviewedById__c`
- **Data Type:** TEXT
- **Description:** Identifies the user who reviewed the request and made the decision (confirmation or rejection) of the node.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the identified entity, such as Unknown, Candidate, Confirmed, or Rejected.
