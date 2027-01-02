---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa637b108067da52b3f635665f0cd2a286591ab8afa21fdabc59fbc0bbfce885
title: Expense DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-expensedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c95034aaf55306c3a07da9b2186c0bf8ff431bba243b86d4efecaca346ff247f
products:
  - Data 360
---
# Expense DMO

Each row represents an expense incurred for a work order, a managed event, a managed event session, or a field visit, including details such as the amount, transaction date, quantity, unit price, and expense type.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Expense_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WorkOrderId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ExpenseOriginId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ExpenseOriginId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **ExpenseOriginId** has a FOREIGNKEY relationship with the [Managed Event Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventsessiondmo-dmo.md) `Id` field.
- **RelatedExpenseTypeId** has a FOREIGNKEY relationship with the [Expense Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensetypedmo-dmo.md) `Id` field.
- **EstimatedExpenseId** has a FOREIGNKEY relationship with the [Estimated Expense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-estimatedexpensedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [Amount](#amount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DiscountPercent](#discountpercent)
- [EstimatedExpenseId](#estimatedexpenseid)
- [ExpenseEndDateTime](#expenseenddatetime)
- [ExpenseOriginId](#expenseoriginid)
- [ExpenseOriginObject](#expenseoriginobject)
- [ExpenseStartDateTime](#expensestartdatetime)
- [ExpenseSysIntegErrorText](#expensesysintegerrortext)
- [ExpenseSystemIntegrationStatus](#expensesystemintegrationstatus)
- [ExpenseType](#expensetype)
- [ExternalSysLastSyncDateTime](#externalsyslastsyncdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAllocationUneven](#isallocationuneven)
- [KQ_AccountId](#kq_accountid)
- [KQ_EstimatedExpenseId](#kq_estimatedexpenseid)
- [KQ_ExpenseOriginId](#kq_expenseoriginid)
- [KQ_Id](#kq_id)
- [KQ_RelatedExpenseTypeId](#kq_relatedexpensetypeid)
- [KQ_WorkOrderId](#kq_workorderid)
- [Quantity](#quantity)
- [RelatedExpenseTypeId](#relatedexpensetypeid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [SubtotalAmount](#subtotalamount)
- [TitleName](#titlename)
- [TotalPriceAmount](#totalpriceamount)
- [TransactionDateTime](#transactiondatetime)
- [UnitPriceAmount](#unitpriceamount)
- [WorkOrderId](#workorderid)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account this expense is tied to

### Amount

- **Field API Name:** `Amount__c`
- **Data Type:** CURRENCY
- **Description:** The monetary amount of the expense

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** Description and comments related to the expense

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
- **Description:** Description of the expense

### DiscountPercent

- **Field API Name:** `DiscountPercent__c`
- **Data Type:** PERCENT
- **Description:** Discount percentage applied

### EstimatedExpenseId

- **Field API Name:** `EstimatedExpenseId__c`
- **Data Type:** TEXT
- **Description:** The estimated expense related to this expense

### ExpenseEndDateTime

- **Field API Name:** `ExpenseEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End date of the expense period

### ExpenseOriginId

- **Field API Name:** `ExpenseOriginId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the source record (managed event, managed event session, or field visit) that this expense originates from.

### ExpenseOriginObject

- **Field API Name:** `ExpenseOriginObject__c`
- **Data Type:** TEXT
- **Description:** The entity type this expense originates from

### ExpenseStartDateTime

- **Field API Name:** `ExpenseStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Start date of the expense period

### ExpenseSysIntegErrorText

- **Field API Name:** `ExpenseSysIntegErrorText__c`
- **Data Type:** TEXT
- **Description:** Error messages from integration failures

### ExpenseSystemIntegrationStatus

- **Field API Name:** `ExpenseSystemIntegrationStatus__c`
- **Data Type:** TEXT
- **Description:** Tracks integration status with expense system

### ExpenseType

- **Field API Name:** `ExpenseType__c`
- **Data Type:** TEXT
- **Description:** The type of the expense

### ExternalSysLastSyncDateTime

- **Field API Name:** `ExternalSysLastSyncDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of last successful sync to external system (e.g. SAP Concur)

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
- **Description:** Indicates disproportionate allocation

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_EstimatedExpenseId

- **Field API Name:** `KQ_EstimatedExpenseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstimatedExpenseId

### KQ_ExpenseOriginId

- **Field API Name:** `KQ_ExpenseOriginId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpenseOriginId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedExpenseTypeId

- **Field API Name:** `KQ_RelatedExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedExpenseTypeId

### KQ_WorkOrderId

- **Field API Name:** `KQ_WorkOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkOrderId

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of items/units for the expense

### RelatedExpenseTypeId

- **Field API Name:** `RelatedExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** The Expense Type this expense relates to

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** Source System External Id

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** Source System Name

### SubtotalAmount

- **Field API Name:** `SubtotalAmount__c`
- **Data Type:** CURRENCY
- **Description:** Quantity * UnitPrice

### TitleName

- **Field API Name:** `TitleName__c`
- **Data Type:** TEXT
- **Description:** Title for the expense

### TotalPriceAmount

- **Field API Name:** `TotalPriceAmount__c`
- **Data Type:** CURRENCY
- **Description:** Quantity * UnitPrice * (1 - Discount)

### TransactionDateTime

- **Field API Name:** `TransactionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the transaction occurred

### UnitPriceAmount

- **Field API Name:** `UnitPriceAmount__c`
- **Data Type:** CURRENCY
- **Description:** Price per unit

### WorkOrderId

- **Field API Name:** `WorkOrderId__c`
- **Data Type:** TEXT
- **Description:** The work order this expense is tied to
