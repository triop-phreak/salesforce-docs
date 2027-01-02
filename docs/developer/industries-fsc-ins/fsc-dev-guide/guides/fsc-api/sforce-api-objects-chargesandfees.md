---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 973d605f587338decb909e6d8393f2c0702924f729f84c30d00cc8c9a31ccf37
title: FinServ_ChargesAndFees__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-chargesandfees.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-chargesandfees.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25fbeb3af328b8c2a8a5f3ff6f0aea1d7742e5cff5e7f8d78809f2a86a7c56ec
products:
  - Financial Services
---

# FinServ_ChargesAndFees__c

Represents agreed-to fees and charges for servicing an individual’s financial account.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### AnnualAccountCharge__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Annual fee for maintaining an account.

### AnnualMembershipFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Annual fee for credit card membership.

### APR__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Annual percentage rate.

### APRType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Annual percentage rate type. Valid values:

    -   Fixed
    -   Other
    -   Variable

### ATMFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: ATM fee.

### BalanceTransferAPR__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: APR for balance transfers.

### CashAdvanceFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for withdrawing cash from a credit card account.

### CashAPR__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Annual percentage rate applied to cash withdrawals.

### CashAPRType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: APR applied to cash borrowed from a credit card account. Valid values:

    -   Fixed
    -   Other
    -   Variable

### ForeignTransactionFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for making a credit card purchase in a foreign currency.

### InsufficientFundsFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for attempting to make a purchase or payment from an account with insufficient funds.

### InterestRate__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Interest rate on a loan account (APR%).

### LatePaymentFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for not paying the minimum payment by the due date.

### MaximumTransactionFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for exceeding the maximum monthly transaction limit.

### MonthlyServiceFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Monthly account maintenance charge.

### OverdraftFees__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for a withdrawal that exceeds the available balance.

### ReplacementCardFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for debit or credit card replacement.

### ReturnedCheckFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for writing or receiving a check returned due to insufficient funds.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the individual in an external data source.

### StatementFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for mailing an account statement.

### StopPaymentFee__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Fee for requesting a stop payment on a check or payment that hasn’t been processed yet.

