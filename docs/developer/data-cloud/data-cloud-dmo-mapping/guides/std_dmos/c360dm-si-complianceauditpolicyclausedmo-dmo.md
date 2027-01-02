---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a855e4f6ae0fca9c4388e20a59881998e2db9663c7c1817f635260350e9f627
title: Compliance Audit Policy Clause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceauditpolicyclausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditpolicyclausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db2c5a9fe42bdef480749be813a80b40d32c01566f475c0297f188cbb7f2b0e5
products:
  - Data 360
---
# Compliance Audit Policy Clause DMO

Represents association between a Compliance Audit and the specific Policy Clause being evaluated.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceAuditPolicyClause_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ComplianceAudit** has a FOREIGNKEY relationship with the [Compliance Audit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditdmo-dmo.md) `Id` field.
- **CompliancePolicyClause** has a FOREIGNKEY relationship with the [Compliance Policy Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclausedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceAudit](#complianceaudit)
- [CompliancePolicyClause](#compliancepolicyclause)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ComplianceAudit](#kq_complianceaudit)
- [KQ_CompliancePolicyClause](#kq_compliancepolicyclause)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceAudit

- **Field API Name:** `ComplianceAudit__c`
- **Data Type:** TEXT
- **Description:** The master compliance audit record to which this policy clause belongs.

### CompliancePolicyClause

- **Field API Name:** `CompliancePolicyClause__c`
- **Data Type:** TEXT
- **Description:** The specific policy clause for the master compliance audit.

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ComplianceAudit

- **Field API Name:** `KQ_ComplianceAudit__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplianceAudit

### KQ_CompliancePolicyClause

- **Field API Name:** `KQ_CompliancePolicyClause__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyClause

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
