---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c07dd54d66edbd715386bdd8e9561583524306961573637e9bd611957c7db5a
title: Reg Cl Cmpl Plcy Cl Ver DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regclcmplplcyclverdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regclcmplplcyclverdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6da335e331ad3c5c58dcd1abb1e36dd8ab8b8dae0769221e339e458e373d265a
products:
  - Data 360
---
# Reg Cl Cmpl Plcy Cl Ver DMO

A junction object that links a regulation clause version to one or more compliance policy clause versions. This entity is used to track which compliance policy clauses are associated with specific regulation clause versions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RegClCmplPlcyClVer_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulationClauseVersionId** has a FOREIGNKEY relationship with the [Regulation Clause Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclauseversiondmo-dmo.md) `Id` field.
- **CompliancePlcyClauseVerId** has a FOREIGNKEY relationship with the [Compliance Policy Clause Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicyclauseversiondmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompliancePlcyClauseVerId](#complianceplcyclauseverid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAiGenerated](#isaigenerated)
- [KQ_CompliancePlcyClauseVerId](#kq_complianceplcyclauseverid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_RegulationClauseVersionId](#kq_regulationclauseversionid)
- [RegClCmplPlcyClVerName](#regclcmplplcyclvername)
- [RegulationClauseVersionId](#regulationclauseversionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompliancePlcyClauseVerId

- **Field API Name:** `CompliancePlcyClauseVerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAiGenerated

- **Field API Name:** `IsAiGenerated__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is ai generated (true) or not (false).

### KQ_CompliancePlcyClauseVerId

- **Field API Name:** `KQ_CompliancePlcyClauseVerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePlcyClauseVerId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulationClauseVersionId

- **Field API Name:** `KQ_RegulationClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulationClauseVersionId

### RegClCmplPlcyClVerName

- **Field API Name:** `RegClCmplPlcyClVerName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reg cl cmpl plcy cl ver name.

### RegulationClauseVersionId

- **Field API Name:** `RegulationClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
