---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e75568fd95ed73361c0f8a362e698a175cfb5168db6f7d04df29d19ae74c3f2e
title: Emissions Allocation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emissionsallocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsallocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 213d9e235da0861536ae72a1fc9915c4803bcb79fd2a1aa23125d4cd7fa82eeb
products:
  - Data 360
---
# Emissions Allocation DMO

Represents information about the percentage of emissions from a child or partner account that are allocated to an account.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmissionsAllocation_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AllocatedFromAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AllocatedToAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AllocatedFromAccountId](#allocatedfromaccountid)
- [AllocatedFromGhgCategory](#allocatedfromghgcategory)
- [AllocatedFromScope](#allocatedfromscope)
- [AllocatedToAccountId](#allocatedtoaccountid)
- [AllocatedToGhgCategory](#allocatedtoghgcategory)
- [AllocatedToScope](#allocatedtoscope)
- [AllocationPct](#allocationpct)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionsAllocationName](#emissionsallocationname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AllocatedFromAccountId](#kq_allocatedfromaccountid)
- [KQ_AllocatedToAccountId](#kq_allocatedtoaccountid)
- [KQ_Id](#kq_id)

### AllocatedFromAccountId

- **Field API Name:** `AllocatedFromAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AllocatedFromGhgCategory

- **Field API Name:** `AllocatedFromGhgCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the allocated from ghg category.

### AllocatedFromScope

- **Field API Name:** `AllocatedFromScope__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the allocated from scope.

### AllocatedToAccountId

- **Field API Name:** `AllocatedToAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AllocatedToGhgCategory

- **Field API Name:** `AllocatedToGhgCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the allocated to ghg category.

### AllocatedToScope

- **Field API Name:** `AllocatedToScope__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the allocated to scope.

### AllocationPct

- **Field API Name:** `AllocationPct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the allocation pct.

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

### EmissionsAllocationName

- **Field API Name:** `EmissionsAllocationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the emissions allocation name.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AllocatedFromAccountId

- **Field API Name:** `KQ_AllocatedFromAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AllocatedFromAccountId

### KQ_AllocatedToAccountId

- **Field API Name:** `KQ_AllocatedToAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AllocatedToAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
