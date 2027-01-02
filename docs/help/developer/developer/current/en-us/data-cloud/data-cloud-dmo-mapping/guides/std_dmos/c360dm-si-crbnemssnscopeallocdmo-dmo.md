---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bb3b7447deddf49827eea427860a4a6abdedcb1d7df153d8335c16a4e4b2e93
title: Crbn Emssn Scope Alloc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-crbnemssnscopeallocdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbnemssnscopeallocdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe86da7f4dcccabe9ba3bd53167500473e38f4505ee43c217925068909f58478
products:
  - Data 360
---
# Crbn Emssn Scope Alloc DMO

Allocation of fuel consumption for different scope emissions. tCO₂e in energy use is calculated and the results are classified as either Scope 1, Scope 2, or Scope 3 emission values. Each individual fuel type has its own scope allocation record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CrbnEmssnScopeAlloc_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrbnEmssnScopeAllocName](#crbnemssnscopeallocname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrbnEmssnScopeAllocName

- **Field API Name:** `CrbnEmssnScopeAllocName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn emssn scope alloc name.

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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
