---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b84b0919bd796a6cf18ccad93ce61488762e33752f8477397ad9c80e0786d09
title: Compliance Policy Clause Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancepolicyclauseversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclauseversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed423d38981a3ee931bfb7c0ee55a726985d77d5d61970ffb61703b0006899e0
products:
  - Data 360
---
# Compliance Policy Clause Version DMO

## Object Properties

**Object API Name:** `ssot__CompliancePolicyClauseVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SourceContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **CompliancePolicyClauseId** has a FOREIGNKEY relationship with the [Compliance Policy Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclausedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeSummaryText](#changesummarytext)
- [ClauseText](#clausetext)
- [CompliancePolicyClauseId](#compliancepolicyclauseid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAIGenerated](#isaigenerated)
- [KQ_CompliancePolicyClauseId](#kq_compliancepolicyclauseid)
- [KQ_Id](#kq_id)
- [KQ_SourceContentDocumentId](#kq_sourcecontentdocumentid)
- [Name](#name)
- [SourceContentDocumentId](#sourcecontentdocumentid)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeSummaryText

- **Field API Name:** `ssot__ChangeSummaryText__c`
- **Data Type:** TEXT
- **Description:** A summary of the changes made to the compliance policyversion.

### ClauseText

- **Field API Name:** `ssot__ClauseText__c`
- **Data Type:** TEXT
- **Description:** The clause details of the compliance policy clause version.

### CompliancePolicyClauseId

- **Field API Name:** `ssot__CompliancePolicyClauseId__c`
- **Data Type:** TEXT
- **Description:** The compliance policy clause associated with the compliance policy clause version.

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
- **Description:** The date when the compliance policy version becomes effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the compliance policy version remains effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this CompliancePolicyClauseVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAIGenerated

- **Field API Name:** `ssot__IsAIGenerated__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the policy clause version is AI generated.

### KQ_CompliancePolicyClauseId

- **Field API Name:** `KQ_CompliancePolicyClauseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyClauseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceContentDocumentId

- **Field API Name:** `KQ_SourceContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceContentDocumentId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the compliance policy clause version.

### SourceContentDocumentId

- **Field API Name:** `ssot__SourceContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the document file that generated the policy clause version.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The date until when the compliance policy version remains effective.
