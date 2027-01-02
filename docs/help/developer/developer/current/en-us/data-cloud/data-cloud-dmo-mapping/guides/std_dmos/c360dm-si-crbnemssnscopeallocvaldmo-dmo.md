---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39ca613eb02b9a65a7da247ed8e1200aef089afba7729b9434f08b9b9ac322a6
title: Crbn Emssn Scope Alloc Val DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-crbnemssnscopeallocvaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbnemssnscopeallocvaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88c9e16c2cfbe511a59b7ebcbdd13ab6f339b91136df05efbbc44452f7fbd49c
products:
  - Data 360
---
# Crbn Emssn Scope Alloc Val DMO

Represents the scope allocation by fuel type

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CrbnEmssnScopeAllocVal_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CrbnEmssnScopeAllocId** has a FOREIGNKEY relationship with the [Crbn Emssn Scope Alloc DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbnemssnscopeallocdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrbnEmssnScopeAllocId](#crbnemssnscopeallocid)
- [CrbnEmssnScopeAllocValName](#crbnemssnscopeallocvalname)
- [CrbnEmssnScpAllocValFuelTypRefId](#crbnemssnscpallocvalfueltyprefid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FuelType](#fueltype)
- [FuelTypeAllocation](#fueltypeallocation)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CrbnEmssnScopeAllocId](#kq_crbnemssnscopeallocid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrbnEmssnScopeAllocId

- **Field API Name:** `CrbnEmssnScopeAllocId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CrbnEmssnScopeAllocValName

- **Field API Name:** `CrbnEmssnScopeAllocValName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn emssn scope alloc val name.

### CrbnEmssnScpAllocValFuelTypRefId

- **Field API Name:** `CrbnEmssnScpAllocValFuelTypRefId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FuelType

- **Field API Name:** `FuelType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the fuel type.

### FuelTypeAllocation

- **Field API Name:** `FuelTypeAllocation__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the fuel type allocation.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CrbnEmssnScopeAllocId

- **Field API Name:** `KQ_CrbnEmssnScopeAllocId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CrbnEmssnScopeAllocId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
