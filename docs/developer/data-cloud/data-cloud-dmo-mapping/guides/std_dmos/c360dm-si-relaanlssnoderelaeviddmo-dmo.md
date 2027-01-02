---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa1a37e25ccb0e410eecc7dd211a76b8bcc83456b082ddc2105e59c66bfe010f
title: Rela Anlss Node Rela Evid DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-relaanlssnoderelaeviddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlssnoderelaeviddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cf2d3a6f2dd4b7be838d0f2b2dbbfe27d13b72ecf461cc74d95afc30a0bcccd
products:
  - Data 360
---
# Rela Anlss Node Rela Evid DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RelaAnlssNodeRelaEvid_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelaAnlssNodeRelaId** has a FOREIGNKEY relationship with the [Rela Anlss Node Rela DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlssnodereladmo-dmo.md) `Id` field.
- **RelaAnlssSourceId** has a FOREIGNKEY relationship with the [Rela Anlss Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relaanlsssourcedmo-dmo.md) `Id` field.


## Fields

- [AdditionalInfoTxt](#additionalinfotxt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentHashTxt](#contenthashtxt)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndOffsetNbr](#endoffsetnbr)
- [EvidenceQualityScoreNbr](#evidencequalityscorenbr)
- [EvidenceSnippetTxt](#evidencesnippettxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelaAnlssNodeRelaId](#kq_relaanlssnoderelaid)
- [KQ_RelaAnlssSourceId](#kq_relaanlsssourceid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [RelaAnlssNodeRelaId](#relaanlssnoderelaid)
- [RelaAnlssSourceId](#relaanlsssourceid)
- [StartOffsetNbr](#startoffsetnbr)

### AdditionalInfoTxt

- **Field API Name:** `AdditionalInfoTxt__c`
- **Data Type:** TEXT
- **Description:** The additional metadata, such as thread IDs or paragraph indices.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentHashTxt

- **Field API Name:** `ContentHashTxt__c`
- **Data Type:** TEXT
- **Description:** The stable hash of the underlying text snippet or chunk.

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

### EndOffsetNbr

- **Field API Name:** `EndOffsetNbr__c`
- **Data Type:** DOUBLE
- **Description:** The ending position of the character or token inside the source.

### EvidenceQualityScoreNbr

- **Field API Name:** `EvidenceQualityScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The quality score of the evidence, ranging from 0 to 1.

### EvidenceSnippetTxt

- **Field API Name:** `EvidenceSnippetTxt__c`
- **Data Type:** TEXT
- **Description:** The short quote used as evidence.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RelaAnlssNodeRelaEvid record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelaAnlssNodeRelaId

- **Field API Name:** `KQ_RelaAnlssNodeRelaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelaAnlssNodeRelaId

### KQ_RelaAnlssSourceId

- **Field API Name:** `KQ_RelaAnlssSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelaAnlssSourceId

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the relationship evidence record.

### RelaAnlssNodeRelaId

- **Field API Name:** `RelaAnlssNodeRelaId__c`
- **Data Type:** TEXT
- **Description:** The relationship analysis edge associated with the record.

### RelaAnlssSourceId

- **Field API Name:** `RelaAnlssSourceId__c`
- **Data Type:** TEXT
- **Description:** The relationship analysis source associated with the record.

### StartOffsetNbr

- **Field API Name:** `StartOffsetNbr__c`
- **Data Type:** DOUBLE
- **Description:** The starting position of the character or token inside the source.
