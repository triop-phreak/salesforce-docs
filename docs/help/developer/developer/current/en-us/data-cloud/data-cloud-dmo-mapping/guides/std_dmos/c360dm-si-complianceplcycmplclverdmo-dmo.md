---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bae946451c4898f25b235a18c581cc37e3d358967a9df789c0e6388f804e7652
title: Compliance Policy Cmpl Clause Ver DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceplcycmplclverdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceplcycmplclverdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0286dadcd9b6278cb4d3101ee44b5ae9465e536beab8ccf1c1ea1ba0646f6660
products:
  - Data 360
---
# Compliance Policy Cmpl Clause Ver DMO

## Object Properties

**Object API Name:** `ssot__CompliancePlcyCmplClVer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompliancePolicyVersionId** has a FOREIGNKEY relationship with the [Compliance Policy Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyversiondmo-dmo.md) `Id` field.
- **CompliancePolicyClauseVersionId** has a FOREIGNKEY relationship with the [Compliance Policy Clause Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclauseversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompliancePolicyClauseVersionId](#compliancepolicyclauseversionid)
- [CompliancePolicyVersionId](#compliancepolicyversionid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompliancePolicyClauseVersionId](#kq_compliancepolicyclauseversionid)
- [KQ_CompliancePolicyVersionId](#kq_compliancepolicyversionid)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompliancePolicyClauseVersionId

- **Field API Name:** `ssot__CompliancePolicyClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** The compliance policy clause version associated with the record.

### CompliancePolicyVersionId

- **Field API Name:** `ssot__CompliancePolicyVersionId__c`
- **Data Type:** TEXT
- **Description:** The compliance policy version associated with the record.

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
- **Description:** A unique, system-generated identifier for this CompliancePlcyCmplClVer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompliancePolicyClauseVersionId

- **Field API Name:** `KQ_CompliancePolicyClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyClauseVersionId

### KQ_CompliancePolicyVersionId

- **Field API Name:** `KQ_CompliancePolicyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the association record between Compliance Policy version and Clause version.
