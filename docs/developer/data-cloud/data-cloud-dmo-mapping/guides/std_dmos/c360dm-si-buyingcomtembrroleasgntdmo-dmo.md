---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d00b5b8d538953626a87e0d8e5ac138cddd3aba11b56e756bbe6fac954c0f12c
title: Buying Comte Mbr Role Asgnt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcomtembrroleasgntdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcomtembrroleasgntdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bb5f0a812e48134ea5b7ecd27b943fdf8d6a948869dbc6d996ab51a77b89308
products:
  - Data 360
---
# Buying Comte Mbr Role Asgnt DMO

Junction entity assigning a buying committee role to a buying committee member. A member can have multiple roles attached from the buying committee's role list.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingComteMbrRoleAsgnt_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuyingCommitteeMemberId** has a FOREIGNKEY relationship with the [Buying Committee Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteememberdmo-dmo.md) `Id` field.
- **BuyingCommitteeRoleId** has a FOREIGNKEY relationship with the [Buying Committee Role DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteeroledmo-dmo.md) `Id` field.


## Fields

- [BuyingCommitteeMemberId](#buyingcommitteememberid)
- [BuyingCommitteeRoleId](#buyingcommitteeroleid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BuyingCommitteeMemberId](#kq_buyingcommitteememberid)
- [KQ_BuyingCommitteeRoleId](#kq_buyingcommitteeroleid)
- [KQ_Id](#kq_id)
- [RoleName](#rolename)

### BuyingCommitteeMemberId

- **Field API Name:** `BuyingCommitteeMemberId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee member this role assignment belongs to.

### BuyingCommitteeRoleId

- **Field API Name:** `BuyingCommitteeRoleId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee role being assigned to the member. If the buying committee has a role, for example Influencer, the user attaches that role to a buying committee member; this entity is a junction since a member can have multiple roles attached from the buying committee's role list.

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BuyingCommitteeMemberId

- **Field API Name:** `KQ_BuyingCommitteeMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuyingCommitteeMemberId

### KQ_BuyingCommitteeRoleId

- **Field API Name:** `KQ_BuyingCommitteeRoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuyingCommitteeRoleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RoleName

- **Field API Name:** `RoleName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the assigned role. Example values include Economic Buyer, Champion, Technical Evaluator, CFO, End User, Gatekeeper, Influencer.
