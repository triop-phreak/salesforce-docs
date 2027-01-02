---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c0e970a49aab308e727bb14aa744a3b75382aca0263c7d14d4264c8518d7401
title: Account Plan Stakeholder Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanstakeholderactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanstakeholderactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46dac43f784fe0a13d0157cade2152fc9f5e9a2d7a5b60e3f531e295bf2d3a56
products:
  - Data 360
---
# Account Plan Stakeholder Action DMO

Represents all Actions being done as part of an Account Plan (e.g., Action Plans, Tasks) linked to a specific Stakeholder.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanStakeholderAction_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanStakeholderId** has a FOREIGNKEY relationship with the [Account Plan Stakeholder DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanstakeholderdmo-dmo.md) `Id` field.
- **ActionRecordId** has a FOREIGNKEY relationship with the [Action Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.md) `Id` field.
- **ActionRecordId** has a FOREIGNKEY relationship with the [Action Plan Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplanitemdmo-dmo.md) `Id` field.
- **ActionRecordId** has a FOREIGNKEY relationship with the [Assessment Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmenttaskdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanStakeholderId](#accountplanstakeholderid)
- [ActionRecordId](#actionrecordid)
- [ActionRecordObject](#actionrecordobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanStakeholderId](#kq_accountplanstakeholderid)
- [KQ_ActionRecordId](#kq_actionrecordid)
- [KQ_Id](#kq_id)

### AccountPlanStakeholderId

- **Field API Name:** `AccountPlanStakeholderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionRecordId

- **Field API Name:** `ActionRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionRecordObject

- **Field API Name:** `ActionRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the action record object.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### KQ_AccountPlanStakeholderId

- **Field API Name:** `KQ_AccountPlanStakeholderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanStakeholderId

### KQ_ActionRecordId

- **Field API Name:** `KQ_ActionRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
