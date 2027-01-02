---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 512e588f1e6f37629aaeb0ff0eb4a457c51ddbfd716415ab53ca55a59c3f08eb
title: Compliance Audit Risk DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceauditriskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditriskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3a9fe1ee758a1461979adc821bb65055d7cbb9518d12d5e9a829943a063af63
products:
  - Data 360
---
# Compliance Audit Risk DMO

Represents relationship between a Compliance Audit and the Risks identified within the audit boundaries.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceAuditRisk_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ComplianceAudit** has a FOREIGNKEY relationship with the [Compliance Audit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditdmo-dmo.md) `Id` field.
- **Risk** has a FOREIGNKEY relationship with the [Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceAudit](#complianceaudit)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ComplianceAudit](#kq_complianceaudit)
- [KQ_Id](#kq_id)
- [KQ_Risk](#kq_risk)
- [Risk](#risk)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceAudit

- **Field API Name:** `ComplianceAudit__c`
- **Data Type:** TEXT
- **Description:** The master compliance audit record to which this risk belongs.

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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Risk

- **Field API Name:** `KQ_Risk__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Risk

### Risk

- **Field API Name:** `Risk__c`
- **Data Type:** TEXT
- **Description:** The specific risk for the master compliance audit.
