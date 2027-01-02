---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 496db0457d53d6f369631cb2914961026bd7e2c7f472be8e82483030a8c54a06
title: Account Plan Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88fe3646e7e8affb37e3a93741190e3d8dfc4050d26ab162cb7f8a4116902d43
products:
  - Data 360
---
# Account Plan Relationship DMO

Represents the relationship between multiple account plans for key account management.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanRelationship_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.
- **RelatedAccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.


## Fields

- [AccountPlanId](#accountplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanId](#kq_accountplanid)
- [KQ_Id](#kq_id)
- [KQ_RelatedAccountPlanId](#kq_relatedaccountplanid)
- [RelatedAccountPlanId](#relatedaccountplanid)

### AccountPlanId

- **Field API Name:** `AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_AccountPlanId

- **Field API Name:** `KQ_AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedAccountPlanId

- **Field API Name:** `KQ_RelatedAccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedAccountPlanId

### RelatedAccountPlanId

- **Field API Name:** `RelatedAccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
