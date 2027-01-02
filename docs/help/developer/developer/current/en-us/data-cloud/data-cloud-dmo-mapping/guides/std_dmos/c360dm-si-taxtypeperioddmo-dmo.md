---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05828f5cb1c2c5aa4f1ab8d9af0da0468655f081f41814026be226675ab0c26e
title: Tax Type Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxtypeperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxtypeperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b45b235f3eefe9cc1bfa50b7ade939a67ea337e1e5f2764190ea907d643d59b7
products:
  - Data 360
---
# Tax Type Period DMO

A discrete reporting period for a tax type, defining the fiscal window (annual, quarterly, monthly) a return is filed against.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxTypePeriod_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxTypeId** has a FOREIGNKEY relationship with the [Tax Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxtypedmo-dmo.md) `Id` field.


## Fields

- [AssessmentYear](#assessmentyear)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_TaxTypeId](#kq_taxtypeid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [StartDate](#startdate)
- [TaxDueDate](#taxduedate)
- [TaxTypeId](#taxtypeid)
- [TaxTypePeriodName](#taxtypeperiodname)
- [TaxYear](#taxyear)

### AssessmentYear

- **Field API Name:** `AssessmentYear__c`
- **Data Type:** TEXT
- **Description:** The tax period assessment year for this income.

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** The timeframe of the tax period. Possible values are: Annual, Quarterly, Monthly, or Semi Annual.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the source record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the tax period.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this tax type period.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_TaxTypeId

- **Field API Name:** `KQ_TaxTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TaxTypeId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the source record was last modified.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the tax period.

### TaxDueDate

- **Field API Name:** `TaxDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The statutory deadline for filing the return for this tax period.

### TaxTypeId

- **Field API Name:** `TaxTypeId__c`
- **Data Type:** TEXT
- **Description:** The tax type associated with this period.

### TaxTypePeriodName

- **Field API Name:** `TaxTypePeriodName__c`
- **Data Type:** TEXT
- **Description:** The display name in the format [TaxType] - [Period]. For example, "Income Tax - FY2025" and "Payroll - Q1 2025".

### TaxYear

- **Field API Name:** `TaxYear__c`
- **Data Type:** TEXT
- **Description:** The tax year, represented as the starting year. For example, 2025 represents the 2025 calendar year in the US, FY2025-26 in India, and April 6, 2025-April 5, 2026 in the UK.
