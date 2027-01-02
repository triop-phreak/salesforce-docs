---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b56418478bb92685f6f0f3f19e3b5111fb5515cbfe28bf0a62958380c66281c6
title: Category Access DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-categoryaccessdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-categoryaccessdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53a1fc271215fd3551d714b8b37372475b0c81158e0b0450ab0b117724a6a3bd
products:
  - Data 360
---
# Category Access DMO

Each row is one rule that grants or denies a role, profile, or permission set access to a specific data category for Knowledge articles or Question.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CategoryAccess_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CategoryGroupId** has a FOREIGNKEY relationship with the [Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-categorydmo-dmo.md) `Id` field.
- **CategoryId** has a FOREIGNKEY relationship with the [Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-categorydmo-dmo.md) `Id` field.
- **UserRoleId** has a FOREIGNKEY relationship with the [Role DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userroledmo-dmo.md) `Id` field.


## Fields

- [AccessScopeName](#accessscopename)
- [CategoryGroupId](#categorygroupid)
- [CategoryId](#categoryid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAccessRevoked](#isaccessrevoked)
- [KQ_CategoryGroupId](#kq_categorygroupid)
- [KQ_CategoryId](#kq_categoryid)
- [KQ_Id](#kq_id)
- [KQ_UserRoleId](#kq_userroleid)
- [PermissionSetId](#permissionsetid)
- [ProfileId](#profileid)
- [UserRoleId](#userroleid)

### AccessScopeName

- **Field API Name:** `AccessScopeName__c`
- **Data Type:** TEXT
- **Description:** The name of the Object to which this category access rule scope is applicable to.

### CategoryGroupId

- **Field API Name:** `CategoryGroupId__c`
- **Data Type:** TEXT
- **Description:** Category Group Id reference, to associate access rule to a given Category Group.

### CategoryId

- **Field API Name:** `CategoryId__c`
- **Data Type:** TEXT
- **Description:** Category Id reference, to associate access rule to a given Category.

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
- **Description:** Unique identifier for this category access rule. Primary key.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAccessRevoked

- **Field API Name:** `IsAccessRevoked__c`
- **Data Type:** BOOLEAN
- **Description:** When true, this row denies access to the category.

### KQ_CategoryGroupId

- **Field API Name:** `KQ_CategoryGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CategoryGroupId

### KQ_CategoryId

- **Field API Name:** `KQ_CategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CategoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UserRoleId

- **Field API Name:** `KQ_UserRoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserRoleId

### PermissionSetId

- **Field API Name:** `PermissionSetId__c`
- **Data Type:** TEXT
- **Description:** Permission Set Id to understand which user this category access is provided.

### ProfileId

- **Field API Name:** `ProfileId__c`
- **Data Type:** TEXT
- **Description:** Profile Id to understand which user this category access is provided.

### UserRoleId

- **Field API Name:** `UserRoleId__c`
- **Data Type:** TEXT
- **Description:** User role reference to understand which user this category access is provided.
