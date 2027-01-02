---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45f14f6d9e245eae96b4d3a1541ba7c4ddcf74bbdb91a85be23ea5162434ddd8
title: Account Plan Stakeholder DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanstakeholderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanstakeholderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 520dcdbecdf9aab725334c97be0a3dc237ddb3454242b7b1f1c22616748be826
products:
  - Data 360
---
# Account Plan Stakeholder DMO

Represents the key individuals who can influence an account's actions or have a vested interest in its outcomes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanStakeholder_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.
- **AccountPlanObjectiveId** has a FOREIGNKEY relationship with the [Account Plan Objective DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanobjectivedmo-dmo.md) `Id` field.
- **StakeholderRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **StakeholderRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanId](#accountplanid)
- [AccountPlanObjectiveId](#accountplanobjectiveid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InfluenceLevel](#influencelevel)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanId](#kq_accountplanid)
- [KQ_AccountPlanObjectiveId](#kq_accountplanobjectiveid)
- [KQ_Id](#kq_id)
- [KQ_StakeholderRecordId](#kq_stakeholderrecordid)
- [RoleType](#roletype)
- [StakeholderObject](#stakeholderobject)
- [StakeholderRecordId](#stakeholderrecordid)
- [Strength](#strength)

### AccountPlanId

- **Field API Name:** `AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountPlanObjectiveId

- **Field API Name:** `AccountPlanObjectiveId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the comment text.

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

### InfluenceLevel

- **Field API Name:** `InfluenceLevel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the influence level.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountPlanId

- **Field API Name:** `KQ_AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanId

### KQ_AccountPlanObjectiveId

- **Field API Name:** `KQ_AccountPlanObjectiveId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanObjectiveId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_StakeholderRecordId

- **Field API Name:** `KQ_StakeholderRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StakeholderRecordId

### RoleType

- **Field API Name:** `RoleType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the role type.

### StakeholderObject

- **Field API Name:** `StakeholderObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the stakeholder object.

### StakeholderRecordId

- **Field API Name:** `StakeholderRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Strength

- **Field API Name:** `Strength__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the strength.
