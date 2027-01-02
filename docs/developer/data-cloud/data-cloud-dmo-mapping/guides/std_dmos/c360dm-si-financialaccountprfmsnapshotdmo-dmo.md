---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7be7f9a4e1107674e6e9364539a1f98229914e8df5af28e3a90849513fa7b23
title: Financial Account Performance Snapshot DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccountprfmsnapshotdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountprfmsnapshotdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7ccef547d47fefb918d849f94eb41f12f5b78ab1fec99d61886435fc6a87083
products:
  - Data 360
---
# Financial Account Performance Snapshot DMO

Financial account performance snapshot showing returns and balances across various time periods

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__FinancialAccountPrfmSnapshotDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [AsOfDate](#asofdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialAccountId](#financialaccountid)
- [FiveYearCurrentBalanceAmt](#fiveyearcurrentbalanceamt)
- [FiveYearReturnNetAmt](#fiveyearreturnnetamt)
- [Id](#id)
- [InceptionToDateReturnNetAmt](#inceptiontodatereturnnetamt)
- [IncepToDateAnnlCurrBalAmt](#inceptodateannlcurrbalamt)
- [IncepToDateAnnNetAmt](#inceptodateannnetamt)
- [IncepToDateCurrentBalAmt](#inceptodatecurrentbalamt)
- [IncepToDateRtrnAnnualizedAmt](#inceptodatertrnannualizedamt)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [MonthToDateCurrentBalAmt](#monthtodatecurrentbalamt)
- [MonthToDateReturnNetAmt](#monthtodatereturnnetamt)
- [OneYearCurrentBalanceAmt](#oneyearcurrentbalanceamt)
- [OneYearReturnNetAmt](#oneyearreturnnetamt)
- [QuarterToDateCurrentBalAmt](#quartertodatecurrentbalamt)
- [QuarterToDateReturnNetAmt](#quartertodatereturnnetamt)
- [ThreeYearCurrentBalanceAmt](#threeyearcurrentbalanceamt)
- [ThreeYearReturnNetAmt](#threeyearreturnnetamt)
- [YearToDateCurrentBalanceAmt](#yeartodatecurrentbalanceamt)
- [YearToDateReturnNetAmt](#yeartodatereturnnetamt)

### AsOfDate

- **Field API Name:** `std__AsOfDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the financial account performance snapshot was calculated.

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

### FinancialAccountId

- **Field API Name:** `std__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the financial account related to the performance record.

### FiveYearCurrentBalanceAmt

- **Field API Name:** `std__FiveYearCurrentBalanceAmt__c`
- **Data Type:** DOUBLE
- **Description:** The 5-year current balance amount for the account.

### FiveYearReturnNetAmt

- **Field API Name:** `std__FiveYearReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The trailing 5-year annualized net return amount for the account, expressed as a decimal percentage.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique identifier for this Financial Account Performance Snapshot record.

### InceptionToDateReturnNetAmt

- **Field API Name:** `std__InceptionToDateReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The inception-to-date cumulative net return amount for the account, expressed as a decimal percentage.

### IncepToDateAnnlCurrBalAmt

- **Field API Name:** `std__IncepToDateAnnlCurrBalAmt__c`
- **Data Type:** DOUBLE
- **Description:** The annualized inception-to-date current balance amount for the account.

### IncepToDateAnnNetAmt

- **Field API Name:** `std__IncepToDateAnnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The annualized inception-to-date net amount for the account.

### IncepToDateCurrentBalAmt

- **Field API Name:** `std__IncepToDateCurrentBalAmt__c`
- **Data Type:** DOUBLE
- **Description:** The inception-to-date current balance amount for the account.

### IncepToDateRtrnAnnualizedAmt

- **Field API Name:** `std__IncepToDateRtrnAnnualizedAmt__c`
- **Data Type:** DOUBLE
- **Description:** The annualized inception-to-date return amount, provided when the account has more than 1 year of data.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountId

- **Field API Name:** `std__KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MonthToDateCurrentBalAmt

- **Field API Name:** `std__MonthToDateCurrentBalAmt__c`
- **Data Type:** DOUBLE
- **Description:** The account market value as of the snapshot date, used as the AUM weight for composite return calculations across accounts.

### MonthToDateReturnNetAmt

- **Field API Name:** `std__MonthToDateReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The month-to-date net return amount for the account, expressed as a decimal.

### OneYearCurrentBalanceAmt

- **Field API Name:** `std__OneYearCurrentBalanceAmt__c`
- **Data Type:** DOUBLE
- **Description:** The 1-year current balance amount for the account.

### OneYearReturnNetAmt

- **Field API Name:** `std__OneYearReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The trailing 1-year net return amount for the account, expressed as a decimal percentage.

### QuarterToDateCurrentBalAmt

- **Field API Name:** `std__QuarterToDateCurrentBalAmt__c`
- **Data Type:** DOUBLE
- **Description:** The quarter-to-date current balance amount for the account.

### QuarterToDateReturnNetAmt

- **Field API Name:** `std__QuarterToDateReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The quarter-to-date net return amount for the account, expressed as a decimal percentage.

### ThreeYearCurrentBalanceAmt

- **Field API Name:** `std__ThreeYearCurrentBalanceAmt__c`
- **Data Type:** DOUBLE
- **Description:** The 3-year current balance amount for the account.

### ThreeYearReturnNetAmt

- **Field API Name:** `std__ThreeYearReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The trailing 3-year annualized net return amount for the account, expressed as a decimal percentage.

### YearToDateCurrentBalanceAmt

- **Field API Name:** `std__YearToDateCurrentBalanceAmt__c`
- **Data Type:** DOUBLE
- **Description:** The year-to-date current balance amount for the account.

### YearToDateReturnNetAmt

- **Field API Name:** `std__YearToDateReturnNetAmt__c`
- **Data Type:** DOUBLE
- **Description:** The year-to-date net return amount for the account, expressed as a decimal.
