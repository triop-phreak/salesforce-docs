---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af5fb99dd8cb7389483cc6a53a96619efa90323420ba7d54d283d5e54663fc70
title: Hcp Treated Condition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hcptreatedconditiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hcptreatedconditiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98325fd429ece6376967705aed87d55f44a1082b798b7ea29a0a627fed788920
products:
  - Data 360
---
# Hcp Treated Condition DMO

Represents a junction object between a healthcare provider, facility, or practitioner and a problem definition that's related to a health condition, such as disease or illness

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HcpTreatedCondition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthConditionDefinitionId** has a FOREIGNKEY relationship with the [Health Condition Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthconditiondefinitiondmo-dmo.md) `Id` field.
- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthConditionDefinitionId](#healthconditiondefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_HealthConditionDefinitionId](#kq_healthconditiondefinitionid)
- [KQ_Id](#kq_id)
- [ProviderTreatedConditionName](#providertreatedconditionname)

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

### EffectiveFromDate

- **Field API Name:** `EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective from date in the YYYY-MM-DD format.

### EffectiveToDate

- **Field API Name:** `EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective to date in the YYYY-MM-DD format.

### HealthcareProviderId

- **Field API Name:** `HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthConditionDefinitionId

- **Field API Name:** `HealthConditionDefinitionId__c`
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

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_HealthConditionDefinitionId

- **Field API Name:** `KQ_HealthConditionDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProviderTreatedConditionName

- **Field API Name:** `ProviderTreatedConditionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the provider treated condition name.
