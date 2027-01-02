---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8e04ad58550f4123f58d8fd3aacbba43e54362bc5af1c2daa7aebd3497c7b45
title: Rebate Program Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogrammemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3601a42308d60afbe70e185a43325d0faa56d55c716e25a18aa25b1d7f31d254
products:
  - Data 360
---
# Rebate Program Member DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramMember_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ShipToAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RebateProgramId** has a FOREIGNKEY relationship with the [Rebate Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [CumulativePayoutAmount](#cumulativepayoutamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPayoutCalcSkipped](#ispayoutcalcskipped)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_RebateProgramId](#kq_rebateprogramid)
- [KQ_ShipToAccountId](#kq_shiptoaccountid)
- [LastActivationDate](#lastactivationdate)
- [LastDeactivationDate](#lastdeactivationdate)
- [MemberName](#membername)
- [MemberStatus](#memberstatus)
- [OwnerId](#ownerid)
- [RebateProgramId](#rebateprogramid)
- [ShipToAccountId](#shiptoaccountid)
- [TotalAccruedAmount](#totalaccruedamount)
- [TotalPayoutAmount](#totalpayoutamount)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to Account

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### CumulativePayoutAmount

- **Field API Name:** `CumulativePayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** Total rebate amount for a member. Sum of Total Payout Amount values from RebateProgramMemberPayout entity.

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

### IsPayoutCalcSkipped

- **Field API Name:** `IsPayoutCalcSkipped__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the rebate payout calculation should be skipped for the rebate program member.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_RebateProgramId

- **Field API Name:** `KQ_RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RebateProgramId

### KQ_ShipToAccountId

- **Field API Name:** `KQ_ShipToAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipToAccountId

### LastActivationDate

- **Field API Name:** `LastActivationDate__c`
- **Data Type:** DATEONLY
- **Description:** The latest date on which the program member was activated.

### LastDeactivationDate

- **Field API Name:** `LastDeactivationDate__c`
- **Data Type:** DATEONLY
- **Description:** The latest date on which the program member was deactivated.

### MemberName

- **Field API Name:** `MemberName__c`
- **Data Type:** TEXT
- **Description:** Name of the member

### MemberStatus

- **Field API Name:** `MemberStatus__c`
- **Data Type:** TEXT
- **Description:** Active/Inactive Status of Membership

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** Owner of the Member

### RebateProgramId

- **Field API Name:** `RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** Reference to RebateProgram

### ShipToAccountId

- **Field API Name:** `ShipToAccountId__c`
- **Data Type:** TEXT
- **Description:** The account for which the additional benefit is being offered.

### TotalAccruedAmount

- **Field API Name:** `TotalAccruedAmount__c`
- **Data Type:** CURRENCY
- **Description:** Total accrued amount for a member. Sum of Accrued Amount values from RebateProgramMemberAccrual

### TotalPayoutAmount

- **Field API Name:** `TotalPayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** Total payout amount for a member. Sum of Payout Amount values from RebateProgramMemberPayout
