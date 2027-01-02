---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e8a706e458570f349e076800581c63242adb1e543b027af2bcaa178c8614594
title: Fincl Acct Asset Und Mgmt Snpsht DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-finclacctassetundmgmtsnpshtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-finclacctassetundmgmtsnpshtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b36a0e99917787316ba4026239b4a74fc2347f10d092915ab5fe4b420d66680f
products:
  - Data 360
---
# Fincl Acct Asset Und Mgmt Snpsht DMO

Date the AUM or performance snapshot was calculated

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FinclAcctAssetUndMgmtSnpsht_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [AsOfDate](#asofdate)
- [AssetUnderManagementAmount](#assetundermanagementamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)

### AsOfDate

- **Field API Name:** `AsOfDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the asset under management or performance snapshot was calculated.

### AssetUnderManagementAmount

- **Field API Name:** `AssetUnderManagementAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total assets under management amount for the household, expressed in USD.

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

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the financial account associated with the asset under management.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the financial account asset under management snapshot.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
