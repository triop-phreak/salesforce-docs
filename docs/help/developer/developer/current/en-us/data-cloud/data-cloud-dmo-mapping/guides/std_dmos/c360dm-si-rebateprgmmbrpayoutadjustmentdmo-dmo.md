---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a0e27a6544d635fd8aade71293b6922a4b99b0a39fc9c7d9ae719c008df18fa
title: Rebate Prgm Mbr Payout Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprgmmbrpayoutadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprgmmbrpayoutadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb301742263c6c5084a8105f279cc90adc0e38590686746583055c6a70b818f
products:
  - Data 360
---
# Rebate Prgm Mbr Payout Adjustment DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebatePrgmMbrPayoutAdjustment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RebateProgramMemberPayoutId** has a FOREIGNKEY relationship with the [Rebate Program Member Payout DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberpayoutdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [ApprovedDate](#approveddate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comments](#comments)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_RebateProgramMemberPayoutId](#kq_rebateprogrammemberpayoutid)
- [PayoutAdjustmentName](#payoutadjustmentname)
- [RebateProgramMemberPayoutId](#rebateprogrammemberpayoutid)
- [Status](#status)

### AdjustmentAmount

- **Field API Name:** `AdjustmentAmount__c`
- **Data Type:** CURRENCY
- **Description:** Value of the adjustment

### ApprovedDate

- **Field API Name:** `ApprovedDate__c`
- **Data Type:** DATEONLY
- **Description:** Approval date of the adjustment

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comments

- **Field API Name:** `Comments__c`
- **Data Type:** TEXT
- **Description:** Notes for adjustment

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** Audit Column

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Audit Column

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

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RebateProgramMemberPayoutId

- **Field API Name:** `KQ_RebateProgramMemberPayoutId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RebateProgramMemberPayoutId

### PayoutAdjustmentName

- **Field API Name:** `PayoutAdjustmentName__c`
- **Data Type:** TEXT
- **Description:** Name of the Adjustment

### RebateProgramMemberPayoutId

- **Field API Name:** `RebateProgramMemberPayoutId__c`
- **Data Type:** TEXT
- **Description:** Rebate Program Member Payout Identifier

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of adjustment
