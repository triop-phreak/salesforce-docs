---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7d8689e39791ec3365f1a729a4952e36d69c1c88609a89d033ce3d622949a56
title: Staged Regulation Clause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stagedregulationclausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stagedregulationclausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e0097dc505a5c0b937256a0673f947f1cd4c36eb0e69638464d654298aee436
products:
  - Data 360
---
# Staged Regulation Clause DMO

Represents a regulation clause in a staged regulation that's ingested from an external source.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `StagedRegulationClause_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulationSourceId** has a FOREIGNKEY relationship with the [Staged Regulation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stagedregulationdmo-dmo.md) `RegulationSourceId` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeType](#changetype)
- [ClauseSourceId](#clausesourceid)
- [ClauseText](#clausetext)
- [ClauseVersion](#clauseversion)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HasChanges](#haschanges)
- [HasChildren](#haschildren)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RegulationSourceId](#kq_regulationsourceid)
- [LastClauseVersionDate](#lastclauseversiondate)
- [Level](#level)
- [Order](#order)
- [ParentClauseSrcId](#parentclausesrcid)
- [ProviderName](#providername)
- [PublishStatus](#publishstatus)
- [RegulationSourceId](#regulationsourceid)
- [RegulationVersion](#regulationversion)
- [SourceSystemUrl](#sourcesystemurl)
- [Title](#title)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeType

- **Field API Name:** `ChangeType__c`
- **Data Type:** TEXT
- **Description:** The type of change to the regulation clause. Possible values are: 10 New, Moved, No change, 20 Updated, 30 Removed.

### ClauseSourceId

- **Field API Name:** `ClauseSourceId__c`
- **Data Type:** TEXT
- **Description:** The source system ID of the regulation clause.

### ClauseText

- **Field API Name:** `ClauseText__c`
- **Data Type:** TEXT
- **Description:** The content of the regulation clause.

### ClauseVersion

- **Field API Name:** `ClauseVersion__c`
- **Data Type:** TEXT
- **Description:** The regulation clause version number.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasChanges

- **Field API Name:** `HasChanges__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the regulation clause has changes. Default value is false.

### HasChildren

- **Field API Name:** `HasChildren__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the regulation clause has child clauses. Default value is false.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique identifier for this Staged Regulation Clause record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulationSourceId

- **Field API Name:** `KQ_RegulationSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationSourceId

### LastClauseVersionDate

- **Field API Name:** `LastClauseVersionDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this regulation clause was last versioned.

### Level

- **Field API Name:** `Level__c`
- **Data Type:** TEXT
- **Description:** The hierarchical position of a child clause. Possible values are: 1-9.

### Order

- **Field API Name:** `Order__c`
- **Data Type:** TEXT
- **Description:** The hierarchical order of a regulation clause.

### ParentClauseSrcId

- **Field API Name:** `ParentClauseSrcId__c`
- **Data Type:** TEXT
- **Description:** The source system ID of the parent regulation clause.

### ProviderName

- **Field API Name:** `ProviderName__c`
- **Data Type:** TEXT
- **Description:** The provider name of the regulation clause change.

### PublishStatus

- **Field API Name:** `PublishStatus__c`
- **Data Type:** TEXT
- **Description:** The publication status of the regulation clause. Possible values are: Prepublished, Published, or Unpublished.

### RegulationSourceId

- **Field API Name:** `RegulationSourceId__c`
- **Data Type:** TEXT
- **Description:** The source system ID of the regulation.

### RegulationVersion

- **Field API Name:** `RegulationVersion__c`
- **Data Type:** TEXT
- **Description:** The regulation version number. The number is updated when an update is received from the regulatory authority.

### SourceSystemUrl

- **Field API Name:** `SourceSystemUrl__c`
- **Data Type:** URL
- **Description:** The direct web link where the regulation was published or hosted that's associated with this clause.

### Title

- **Field API Name:** `Title__c`
- **Data Type:** TEXT
- **Description:** The regulation clause title.
