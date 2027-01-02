---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b398747d4580799b93d7a3d2c9e61db1c6f9f7d011d26c1b92a29bab7addcee
title: Territory Model DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-territorymodeldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-territorymodeldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83380bf7bda898e970e8cbfe7a75e2befa7de689764092d61cfef71a56cb0efa
products:
  - Data 360
---
# Territory Model DMO

## Object Properties

**Object API Name:** `ssot__TerritoryModel__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActivatedDateTime](#activateddatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeactivatedDateTime](#deactivateddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastOppTerrAsgntEndDateTime](#lastoppterrasgntenddatetime)
- [LastRunRulesEndDateTime](#lastrunrulesenddatetime)
- [TerritoryModelDescription](#territorymodeldescription)
- [TerritoryModelName](#territorymodelname)
- [TerritoryModelState](#territorymodelstate)

### ActivatedDateTime

- **Field API Name:** `ssot__ActivatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the territory model was activated.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeactivatedDateTime

- **Field API Name:** `ssot__DeactivatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the territory model was archived.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Territory Model record and this is a Primary Key.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastOppTerrAsgntEndDateTime

- **Field API Name:** `ssot__LastOppTerrAsgntEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the opportunity territory assignment filter was last run. Used for Filter-Based Opportunity Territory Assignment.

### LastRunRulesEndDateTime

- **Field API Name:** `ssot__LastRunRulesEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the last rules run was completed.

### TerritoryModelDescription

- **Field API Name:** `ssot__TerritoryModelDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the territory model.

### TerritoryModelName

- **Field API Name:** `ssot__TerritoryModelName__c`
- **Data Type:** TEXT
- **Description:** The territory model name.

### TerritoryModelState

- **Field API Name:** `ssot__TerritoryModelState__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Territory Model State record.
