---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad32d5cbf87f77055064d11d31ea17a9ade1251ff10d32659d6768bbbf9f970d
title: Object Territory DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-objectterritorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-objectterritorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34c9fe1f22fa9470a20d83653758e20aabba037bd1857d5c4561aa2724457cd8
products:
  - Data 360
---
# Object Territory DMO

Represents the assignment of a record (such as an Account, Lead, or Opportunity) to a sales territory via the object-territory association.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__ObjectTerritoryDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ObjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ObjectId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **SalesTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.


## Fields

- [AssociationCauseText](#associationcausetext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [ObjectId](#objectid)
- [ObjectName](#objectname)
- [SalesTerritoryId](#salesterritoryid)

### AssociationCauseText

- **Field API Name:** `std__AssociationCauseText__c`
- **Data Type:** TEXT
- **Description:** How the record became associated with the territory. Possible values include: Territory2Manual, TerritoryManual, RuleTerritory2Association.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each object-territory association record and this is a Primary Key.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ObjectId

- **Field API Name:** `std__ObjectId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the record that is assigned to the territory. Maximum size is 18 characters.

### ObjectName

- **Field API Name:** `std__ObjectName__c`
- **Data Type:** TEXT
- **Description:** The API name of the object type of the assigned record, for example Account, Lead, or Opportunity.

### SalesTerritoryId

- **Field API Name:** `std__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the territory that the record is assigned to. Maximum size is 18 characters.
