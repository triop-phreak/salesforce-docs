---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 273a3ce9154dc662ca7e8f697116dc85d8ff199eb7687a758cfe8f2c9c5bcd8d
title: Compliance Policy Clause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancepolicyclausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37a5e11daa5deedf73c5b3154b699dc51de70a54929f857ce289501dc35da9f0
products:
  - Data 360
---
# Compliance Policy Clause DMO

## Object Properties

**Object API Name:** `ssot__CompliancePolicyClause__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentCompliancePolicyClauseId** has a FOREIGNKEY relationship with the [Compliance Policy Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclausedmo-dmo.md) `Id` field.
- **CompliancePolicyId** has a FOREIGNKEY relationship with the [Compliance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [CompliancePolicyId](#compliancepolicyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompliancePolicyId](#kq_compliancepolicyid)
- [KQ_Id](#kq_id)
- [KQ_ParentCompliancePolicyClauseId](#kq_parentcompliancepolicyclauseid)
- [Name](#name)
- [ParentCompliancePolicyClauseId](#parentcompliancepolicyclauseid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Optional space for storing internal notes or observations about the regulation.

### CompliancePolicyId

- **Field API Name:** `ssot__CompliancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent compliance policy.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the compliance policy clause.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this CompliancePolicyClause record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompliancePolicyId

- **Field API Name:** `KQ_CompliancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentCompliancePolicyClauseId

- **Field API Name:** `KQ_ParentCompliancePolicyClauseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCompliancePolicyClauseId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The title or name of the clause.

### ParentCompliancePolicyClauseId

- **Field API Name:** `ssot__ParentCompliancePolicyClauseId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent clause.
