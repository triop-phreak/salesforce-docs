---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c14eee3d4cc74318797eacfce55a85cee7ce4492d06b64cd0a72a4bea787160d
title: Regulation Clause Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulationclauseversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclauseversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e6c8048b1f51d0aa92f0fba71a2a1f2d97c478cae254b8cd728d2369eca495
products:
  - Data 360
---
# Regulation Clause Version DMO

## Object Properties

**Object API Name:** `ssot__RegulationClauseVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **RegulationClauseId** has a FOREIGNKEY relationship with the [Regulation Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclausedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeSummary](#changesummary)
- [ClauseText](#clausetext)
- [ContentDocumentId](#contentdocumentid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAiGenerated](#isaigenerated)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_Id](#kq_id)
- [KQ_RegulationClauseId](#kq_regulationclauseid)
- [Name](#name)
- [RegulationClauseId](#regulationclauseid)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeSummary

- **Field API Name:** `ssot__ChangeSummary__c`
- **Data Type:** TEXT
- **Description:** A description of the changes or revisions made in the regulation clause version.

### ClauseText

- **Field API Name:** `ssot__ClauseText__c`
- **Data Type:** TEXT
- **Description:** The description of the regulation clause version.

### ContentDocumentId

- **Field API Name:** `ssot__ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Specifies document from which clause is extracted.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The effective start date of the regulation clause version.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The expiry date of the regulation clause version.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulationClauseVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAiGenerated

- **Field API Name:** `ssot__IsAiGenerated__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies if the clause was AI generated.

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulationClauseId

- **Field API Name:** `KQ_RegulationClauseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationClauseId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the regulation clause version.

### RegulationClauseId

- **Field API Name:** `ssot__RegulationClauseId__c`
- **Data Type:** TEXT
- **Description:** The regulation clause associated with the regulation clause version.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the regulation clause version. Example values include Draft, Published, Active.
