---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ae6c4ef59607ecbcae469ea6603b9fd3946e352503d73479f7310cd05c290b7
title: Collection Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-collectionplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 669fc73bd38e08149cd3841fa9b6f1dcbead7f0c3bdc87bc80417dec412987bb
products:
  - Data 360
---
# Collection Plan DMO

## Object Properties

**Object API Name:** `ssot__CollectionPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CollectionPlanReasonId** has a FOREIGNKEY relationship with the [Collection Plan Reason DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplanreasondmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClosedDate](#closeddate)
- [CollectedAmount](#collectedamount)
- [CollectionPlanReasonId](#collectionplanreasonid)
- [CollectionPlanSegment](#collectionplansegment)
- [CollectionPlanStatus](#collectionplanstatus)
- [CurrentDueAmount](#currentdueamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DaysPastDueNumber](#dayspastduenumber)
- [DueDate](#duedate)
- [FirstCallDateTime](#firstcalldatetime)
- [FirstEmailDateTime](#firstemaildatetime)
- [FirstSMSDateTime](#firstsmsdatetime)
- [Id](#id)
- [InitialDueAmount](#initialdueamount)
- [InternalOrganizationId](#internalorganizationid)
- [IsClosed](#isclosed)
- [KQ_AccountId](#kq_accountid)
- [KQ_CollectionPlanReasonId](#kq_collectionplanreasonid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PromiseToPayCount](#promisetopaycount)
- [ReferenceContextId](#referencecontextid)
- [ReferenceContextObject](#referencecontextobject)
- [RiskScore](#riskscore)
- [TotalFeesAmount](#totalfeesamount)
- [TotalInterestAmount](#totalinterestamount)
- [TotalTaxAmount](#totaltaxamount)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Primary Account associated with the Collection.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClosedDate

- **Field API Name:** `ssot__ClosedDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the collection plan was closed.

### CollectedAmount

- **Field API Name:** `ssot__CollectedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The collected amount for the collection plan.

### CollectionPlanReasonId

- **Field API Name:** `ssot__CollectionPlanReasonId__c`
- **Data Type:** TEXT
- **Description:** The reason for initiating the collection process, including non-payment of bills, bankruptcy, outstanding invoices, and deceased account holders.

### CollectionPlanSegment

- **Field API Name:** `ssot__CollectionPlanSegment__c`
- **Data Type:** TEXT
- **Description:** The segment or category this collection plan falls into. For example, HNI-DPD-0-15, HNI-DPD-16-20, VIP-DPD-0-15.

### CollectionPlanStatus

- **Field API Name:** `ssot__CollectionPlanStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the collection plan. For example, New, InProgress, PromiseToPay Registered, PromiseToPay Broken, Closed.

### CurrentDueAmount

- **Field API Name:** `ssot__CurrentDueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The current outstanding amount for the collection.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DaysPastDueNumber

- **Field API Name:** `ssot__DaysPastDueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of days that a payment is past its scheduled or expected due date.

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date by which individuals or an organization were expected to make a payment towards the outstanding amount.

### FirstCallDateTime

- **Field API Name:** `ssot__FirstCallDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the first phone call was made to notify an individual or organization about the repayment of funds.

### FirstEmailDateTime

- **Field API Name:** `ssot__FirstEmailDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the first email was sent to notify an individual or organization about the repayment of funds.

### FirstSMSDateTime

- **Field API Name:** `ssot__FirstSMSDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the first message was sent to notify an individual or organization about the due amount.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CollectionPlan record. Maximum size is 15 characters.

### InitialDueAmount

- **Field API Name:** `ssot__InitialDueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The initial due amount of the collection.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsClosed

- **Field API Name:** `ssot__IsClosed__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the collection plan is closed.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CollectionPlanReasonId

- **Field API Name:** `KQ_CollectionPlanReasonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CollectionPlanReasonId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the collection plan.

### PromiseToPayCount

- **Field API Name:** `ssot__PromiseToPayCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of commitments made by an individual or an organization to repay the amount they owe within a specified timeframe.

### ReferenceContextId

- **Field API Name:** `ssot__ReferenceContextId__c`
- **Data Type:** TEXT
- **Description:** Refers to the record against which the collection plan is created. For example, FinancialAccount, BillingAccount.

### ReferenceContextObject

- **Field API Name:** `ssot__ReferenceContextObject__c`
- **Data Type:** TEXT
- **Description:** Name of the reference object. For example, FinancialAccount, Billing Account.

### RiskScore

- **Field API Name:** `ssot__RiskScore__c`
- **Data Type:** DOUBLE
- **Description:** The numerical score that's  computed based on the Einstein model. This score is used to assess one's repayment capacity.

### TotalFeesAmount

- **Field API Name:** `ssot__TotalFeesAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of any fee amount associated with the collection. It includes any applicable surcharges, processing fees, penalties, and any other additional charges incurred.

### TotalInterestAmount

- **Field API Name:** `ssot__TotalInterestAmount__c`
- **Data Type:** DOUBLE
- **Description:** The cumulative sum of all interest charges accrued over a specified time period.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total tax amount of the collection.
