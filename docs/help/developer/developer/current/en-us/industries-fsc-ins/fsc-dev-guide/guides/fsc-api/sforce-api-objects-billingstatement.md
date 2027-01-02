---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38fd0ac8b75dc47cfd49692f455e044cd8773051e21b1b3eb82fd9c8c07b9811
title: FinServ_BillingStatement__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-billingstatement.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-billingstatement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 953a6625153c4fd2d21486df00ae358044f544f74d6f854bea698dc7efa3325c
products:
  - Financial Services
---

# FinServ_BillingStatement__c

Represents a billing statement for an individual’s financial account.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BalanceTransfers__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Balance transfer details.

### BillingPeriodEnd__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Billing period end date.

### BillingPeriodStart__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Billing period start date.

### CashAdvances__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Cash advance amount for the billing period.

### Deposits__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Deposit made to the account during the billing period.

### EndingBalance__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Balance due on the account during the billing period.

### FeesCharged__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee charged during the billing period.

### FinancialAccount__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Financial account associated with this billing statement.

### InsurancePolicy__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The insurance policy associated with the billing statement

### InterestThisPeriod__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Interest charged on the account during the billing period.

### InterestYTD__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Interest charged year to date.

### LastPaymentDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date of the last payment made on the account.

### MinimumPaymentDue__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Minimum payment required by the due date.

### OtherCredits__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Other credits made during the billing period.

### PastDueAmount__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Amount past due as of the statement date.

### PaymentDueDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date a payment is due.

### Payments__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Payment received since the last statement.

### PreviousBalance__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Account balance at the end of the previous billing period.

### Purchases__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Total purchases made during the current billing period.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the individual in an external data source.

### StatementDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date the current statement was generated.

### Withdrawals__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Cash withdrawal made during the billing period.

