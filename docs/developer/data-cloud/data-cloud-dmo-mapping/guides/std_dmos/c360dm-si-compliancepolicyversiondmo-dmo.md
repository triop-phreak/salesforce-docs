---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61bc75e27966a4ab50cb70a66c9d3c5e85051dda5513acfb8c811031b792e647
title: Compliance Policy Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancepolicyversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5271b13b4891ebf850b5f06fa107363b9d9320975fd8015e63e41f4c8634d1b
products:
  - Data 360
---
# Compliance Policy Version DMO

## Object Properties

**Object API Name:** `ssot__CompliancePolicyVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompliancePolicyId** has a FOREIGNKEY relationship with the [Compliance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicydmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeSummaryText](#changesummarytext)
- [CompliancePolicyId](#compliancepolicyid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompliancePolicyId](#kq_compliancepolicyid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ReferenceDocumentsLink](#referencedocumentslink)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeSummaryText

- **Field API Name:** `ssot__ChangeSummaryText__c`
- **Data Type:** TEXT
- **Description:** A summary of the changes made to the compliance policy version.

### CompliancePolicyId

- **Field API Name:** `ssot__CompliancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent compliance policy.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the policy version.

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
- **Description:** A unique, system-generated identifier for this CompliancePolicyVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompliancePolicyId

- **Field API Name:** `KQ_CompliancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the compliance policy version.

### ReferenceDocumentsLink

- **Field API Name:** `ssot__ReferenceDocumentsLink__c`
- **Data Type:** TEXT
- **Description:** The URLs to the supporting documents for the version.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the compliance policy version. For example, Draft, Active, Published, Retired.
