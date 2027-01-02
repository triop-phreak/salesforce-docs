---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e99c6498b1dcee5ba91492bd15982a843ee36eaac51dd6b81f6de5e316ce058
title: Reg Cl Cmpl Control Ver DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regclcmplcontrolverdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regclcmplcontrolverdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 519152fd6bb7da6abc1c6dc2d4b246f76b7866ee068de486c35d677bfeb45d2b
products:
  - Data 360
---
# Reg Cl Cmpl Control Ver DMO

A junction object that links a regulation clause version to one or more compliance control versions. This entity is used to track which compliance controls are associated with specific regulation clause versions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RegClCmplControlVer_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulationClauseVersionId** has a FOREIGNKEY relationship with the [Regulation Clause Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulationclauseversiondmo-dmo.md) `Id` field.
- **ComplianceControlVersionId** has a FOREIGNKEY relationship with the [Compliance Control Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancecontrolversiondmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceControlVersionId](#compliancecontrolversionid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAiGenerated](#isaigenerated)
- [KQ_ComplianceControlVersionId](#kq_compliancecontrolversionid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_RegulationClauseVersionId](#kq_regulationclauseversionid)
- [RegClCmplControlVerName](#regclcmplcontrolvername)
- [RegulationClauseVersionId](#regulationclauseversionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceControlVersionId

- **Field API Name:** `ComplianceControlVersionId__c`
- **Data Type:** TEXT
- **Description:** The compliance control version associated with the record.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created the record.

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
- **Description:** The unique identifier of the regulation clause compliance control version record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAiGenerated

- **Field API Name:** `IsAiGenerated__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the record was created by using impact analysis.

### KQ_ComplianceControlVersionId

- **Field API Name:** `KQ_ComplianceControlVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplianceControlVersionId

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

### RegClCmplControlVerName

- **Field API Name:** `RegClCmplControlVerName__c`
- **Data Type:** TEXT
- **Description:** The autogenerated name for the junction object record.

### RegulationClauseVersionId

- **Field API Name:** `RegulationClauseVersionId__c`
- **Data Type:** TEXT
- **Description:** The regulation clause version associated with the record.
