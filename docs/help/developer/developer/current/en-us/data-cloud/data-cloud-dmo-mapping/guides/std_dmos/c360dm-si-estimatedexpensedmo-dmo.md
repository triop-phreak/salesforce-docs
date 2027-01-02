---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28ab7417e964e1d4e095a50b2d57acffac4d9003e9a17355c44fbd2ef8e44547
title: Estimated Expense DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-estimatedexpensedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-estimatedexpensedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7a113daf6bad79e408dbec0a29093c7fd74ef568b2ddfafe21573aa6f2a7c4b
products:
  - Data 360
---
# Estimated Expense DMO

An estimated expense is a projected cost that an organization anticipates incurring for specific activities, projects, or operations. It is based on historical data, market research, and analysis of resource requirements. These estimates help in budgeting and financial planning, allowing for better allocation of resources. Regularly reviewing and adjusting these estimates can improve accuracy and inform strategic decisions. Accurate estimates ensure that the organization remains financially viable and prepared for unexpected costs.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EstimatedExpense_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ExpenseSourceId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **ExpenseTypeId** has a FOREIGNKEY relationship with the [Expense Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensetypedmo-dmo.md) `Id` field.


## Fields

- [Amount](#amount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpenseSourceId](#expensesourceid)
- [ExpenseSourceObject](#expensesourceobject)
- [ExpenseTypeId](#expensetypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAllocationUneven](#isallocationuneven)
- [KQ_ExpenseSourceId](#kq_expensesourceid)
- [KQ_ExpenseTypeId](#kq_expensetypeid)
- [KQ_Id](#kq_id)
- [Quantity](#quantity)
- [Status](#status)
- [UnitPriceAmount](#unitpriceamount)

### Amount

- **Field API Name:** `Amount__c`
- **Data Type:** CURRENCY
- **Description:** This field represents the projected cost or anticipated expenditure for a given item or service. It may not reflect the actual amount incurred but serves as a preliminary budget or forecasted expense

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The "Description" field provides a detailed overview of the estimated expense, outlining its purpose and nature. This may include information about the item or service, the reason for the expense, and any relevant details that help clarify its necessity. By providing a comprehensive description, users can ensure transparency and facilitate informed decision-making regarding budgeting and financial planning for the project or event.

### ExpenseSourceId

- **Field API Name:** `ExpenseSourceId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the source record (for example, a managed event) that this estimated expense originates from.

### ExpenseSourceObject

- **Field API Name:** `ExpenseSourceObject__c`
- **Data Type:** TEXT
- **Description:** This field indicates the type of Event Source object being used in a polymorphic field.

### ExpenseTypeId

- **Field API Name:** `ExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** This type is used to categorize multiple related expenses under a single category. It allows for tracking and summarizing various expenses that fall within a common purpose or category, providing a consolidated view of the total expenditure within that group

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAllocationUneven

- **Field API Name:** `IsAllocationUneven__c`
- **Data Type:** BOOLEAN
- **Description:** This Boolean field on EstimatedExpense indicates the allocation mode for a given estimated expense: false (Even Allocation): The system automatically and uniformly distributes the total expense amount across all participants. true (Uneven Allocation): The expense is distributed using specific, custom values designated for each individual participant.

### KQ_ExpenseSourceId

- **Field API Name:** `KQ_ExpenseSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpenseSourceId

### KQ_ExpenseTypeId

- **Field API Name:** `KQ_ExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpenseTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity in the context of estimated expenses refers to the number of units of a specific item or service being purchased or used. It indicates how many units of the item are required

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of an estimated expense refers to the current state or stage of that expense in the approval or spending process. It indicates whether the expense has been approved, pending approval, rejected, completed, or is still under review

### UnitPriceAmount

- **Field API Name:** `UnitPriceAmount__c`
- **Data Type:** CURRENCY
- **Description:** The unit price in an estimated expense refers to the cost per single unit of a given item or service
