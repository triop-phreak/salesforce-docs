---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc986eb69296547db488bbda7dbc25ebf69369d47fac971457c89d6c98b94b11
title: Asset Service Level Objective Cnsqnc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetservicelevelobjectiveconsequencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetservicelevelobjectiveconsequencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b529c85afabc38188cc2c4e2e287a110e086d87dd2696907ed2792ccfab28cc
products:
  - Data 360
---
# Asset Service Level Objective Cnsqnc DMO

## Object Properties

**Object API Name:** `ssot__AssetServiceLevelObjectiveConsequence__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

**note:** In a non-default data space, this DMO's API name is `<prefix>_AssetServiceLevelObjectiveCnsqnc__dlm`, where `<prefix>` is the data space prefix. The name is shortened so that it stays within the 40-character limit after the prefix is added.

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [ServiceLevelSpecConsequence](#servicelevelspecconsequence)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ServiceLevelSpecConsequence

- **Field API Name:** `ssot__ServiceLevelSpecConsequence__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service level spec consequence.
