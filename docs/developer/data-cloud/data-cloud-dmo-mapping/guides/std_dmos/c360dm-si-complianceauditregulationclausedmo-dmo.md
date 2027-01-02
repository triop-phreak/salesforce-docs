---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ce128740460a6d857c382a4ff45f5206643f4414e9b7cbfdb3b0689ce53ee00
title: Compliance Audit Regulation Clause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceauditregulationclausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditregulationclausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10337100b948ad6a8d8ed8175997058ba3c14db711f8809f38a899be4bd359a6
products:
  - Data 360
---
# Compliance Audit Regulation Clause DMO

Represents association between a Compliance Audit and the specific Regulation Clause being evaluated.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceAuditRegulationClause_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ComplianceAudit** has a FOREIGNKEY relationship with the [Compliance Audit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceauditdmo-dmo.md) `Id` field.
- **RegulationClause** has a FOREIGNKEY relationship with the [Regulation Clause DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclausedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceAudit](#complianceaudit)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ComplianceAudit](#kq_complianceaudit)
- [KQ_Id](#kq_id)
- [KQ_RegulationClause](#kq_regulationclause)
- [RegulationClause](#regulationclause)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceAudit

- **Field API Name:** `ComplianceAudit__c`
- **Data Type:** TEXT
- **Description:** The master compliance audit record to which this regulation clause belongs.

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

### KQ_RegulationClause

- **Field API Name:** `KQ_RegulationClause__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationClause

### RegulationClause

- **Field API Name:** `RegulationClause__c`
- **Data Type:** TEXT
- **Description:** The specific regulation clause for the master compliance audit.
