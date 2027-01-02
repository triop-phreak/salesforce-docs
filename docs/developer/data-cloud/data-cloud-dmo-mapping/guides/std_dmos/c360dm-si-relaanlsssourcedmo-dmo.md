---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c30f405718b6e7f3c790336c453ea1c58d9a7f54e6e7e81c4e2f11a54564fd3
title: Rela Anlss Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-relaanlsssourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlsssourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c44b75f3560d220b152ca3c0d45fb0bd9c921ab1a44eed5936220539457267f
products:
  - Data 360
---
# Rela Anlss Source DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RelaAnlssSource_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelationshipAnalysisId** has a FOREIGNKEY relationship with the [Relationship Analysis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relationshipanalysisdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConfidenceScoreNbr](#confidencescorenbr)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelationshipAnalysisId](#kq_relationshipanalysisid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [RelationshipAnalysisId](#relationshipanalysisid)
- [SourceDataTxt](#sourcedatatxt)
- [SourceReferenceTxt](#sourcereferencetxt)
- [SourceType](#sourcetype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConfidenceScoreNbr

- **Field API Name:** `ConfidenceScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The reliability score of the source, ranging from 0 to 1.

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
- **Description:** Required. A unique, system-generated identifier for this RelaAnlssSource record.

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

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the relationship source record.

### RelationshipAnalysisId

- **Field API Name:** `RelationshipAnalysisId__c`
- **Data Type:** TEXT
- **Description:** The relationship analysis associated with the record.

### SourceDataTxt

- **Field API Name:** `SourceDataTxt__c`
- **Data Type:** TEXT
- **Description:** The compact chunk or normalized metadata used by the Large Language Model (LLM).

### SourceReferenceTxt

- **Field API Name:** `SourceReferenceTxt__c`
- **Data Type:** TEXT
- **Description:** The locator for the source, such as a URL, content document link, or internal handle.

### SourceType

- **Field API Name:** `SourceType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of source, such as Web, Email, or Call.
