---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d42de1dfb58c1a1eab968146400762bec6d130e6f5b695c213f5c1c5082b66d4
title: Activity Plan Sales Territory DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-activityplansalesterritorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activityplansalesterritorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f2fb115917653fc941cf23a1b847d58760cb9709c515ba04ca9895067c7caa9
products:
  - Data 360
---
# Activity Plan Sales Territory DMO

## Object Properties

**Object API Name:** `ssot__ActivityPlanSalesTerritory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.
- **ActivityPlanId** has a FOREIGNKEY relationship with the [Activity Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activityplandmo-dmo.md) `Id` field.


## Fields

- [ActivityPlanId](#activityplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActivityPlanId](#kq_activityplanid)
- [KQ_Id](#kq_id)
- [KQ_SalesTerritoryId](#kq_salesterritoryid)
- [SalesTerritoryId](#salesterritoryid)

### ActivityPlanId

- **Field API Name:** `ssot__ActivityPlanId__c`
- **Data Type:** TEXT
- **Description:** The Activity Plan associated with the Activity Plan Sales Territory.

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
- **Description:** Required. A unique, system-generated identifier for this ActivityPlanSalesTerritory record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActivityPlanId

- **Field API Name:** `KQ_ActivityPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesTerritoryId

- **Field API Name:** `KQ_SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesTerritoryId

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The territory that's associated with the Activity Plan.
