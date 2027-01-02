---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffcb8ce9d3629ed14b6a95f28790de8733656947f4c0213ab589a3a1b40a083d
title: Financial Goal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialgoaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialgoaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 807b5bef532935819409d65e3c7ceb83d715a72329b7041505705a89098ca2b4
products:
  - Data 360
---
# Financial Goal DMO

## Object Properties

**Object API Name:** `ssot__FinancialGoal__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialPlanId** has a FOREIGNKEY relationship with the [Financial Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialplandmo-dmo.md) `Id` field.


## Fields

- [ActualValueAmount](#actualvalueamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDate](#completiondate)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EstimatedSuccessPercent](#estimatedsuccesspercent)
- [FinancialGoalPriority](#financialgoalpriority)
- [FinancialGoalStatus](#financialgoalstatus)
- [FinancialGoalType](#financialgoaltype)
- [FinancialPlanId](#financialplanid)
- [Id](#id)
- [InitialValueAmount](#initialvalueamount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialPlanId](#kq_financialplanid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDate](#startdate)
- [TargetDate](#targetdate)
- [TargetValueAmount](#targetvalueamount)

### ActualValueAmount

- **Field API Name:** `ssot__ActualValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Actual Value of the Financial Goal.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDate

- **Field API Name:** `ssot__CompletionDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the completion date.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Financial Goal.

### EstimatedSuccessPercent

- **Field API Name:** `ssot__EstimatedSuccessPercent__c`
- **Data Type:** DOUBLE
- **Description:** The success percentage that's estimated for the financial goal.

### FinancialGoalPriority

- **Field API Name:** `ssot__FinancialGoalPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the Financial Goal. For example, HIGH, MEDIUM, LOW.

### FinancialGoalStatus

- **Field API Name:** `ssot__FinancialGoalStatus__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Goal Status.

### FinancialGoalType

- **Field API Name:** `ssot__FinancialGoalType__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Goal Type.

### FinancialPlanId

- **Field API Name:** `ssot__FinancialPlanId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated financial plan.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialGoal record. Maximum size is 15 characters.

### InitialValueAmount

- **Field API Name:** `ssot__InitialValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Initial Value of the Financial Goal.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialPlanId

- **Field API Name:** `KQ_FinancialPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Financial Goal.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the financial goal.

### TargetDate

- **Field API Name:** `ssot__TargetDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the target date.

### TargetValueAmount

- **Field API Name:** `ssot__TargetValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Target Value of the Financial Goal.
