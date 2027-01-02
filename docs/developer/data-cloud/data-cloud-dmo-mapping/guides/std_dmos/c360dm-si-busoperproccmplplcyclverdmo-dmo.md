---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b8a4ce955f063b938b2e33eec321bcbbbab48d1c12a5eb4f4144a0edfa6c3bd
title: Bus Oper Proc Cmpl Plcy Cl Ver DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-busoperproccmplplcyclverdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-busoperproccmplplcyclverdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fea1f8f3db57ad212eb614a5a682d1652f94cb4e4d1a89b0a49b75f053012087
products:
  - Data 360
---
# Bus Oper Proc Cmpl Plcy Cl Ver DMO

## Object Properties

**Object API Name:** `ssot__BusOperProcCmplPlcyClVer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompliancePolicyClauseVersionId** has a FOREIGNKEY relationship with the [Compliance Policy Clause Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclauseversiondmo-dmo.md) `Id` field.


## Fields

- [BusinessOperationProcessId](#businessoperationprocessid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompliancePolicyClauseVersionId](#compliancepolicyclauseversionid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompliancePolicyClauseVersionId](#kq_compliancepolicyclauseversionid)
- [KQ_Id](#kq_id)
- [Name](#name)

### BusinessOperationProcessId

- **Field API Name:** `ssot__BusinessOperationProcessId__c`
- **Data Type:** TEXT
- **Description:** The business operations process associated with the record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompliancePolicyClauseVersionId

- **Field API Name:** `ssot__CompliancePolicyClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** The compliance policy clause version associated with the record.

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
- **Description:** A unique, system-generated identifier for this BusOperProcCmplPlcyClVer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompliancePolicyClauseVersionId

- **Field API Name:** `KQ_CompliancePolicyClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyClauseVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the association record between Business Process and Compliance Policy Clause version.
