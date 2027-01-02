---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a79e6e99367429cfaab8cd31b154a0c10a29fc90b39478bb61e0fb228ff408c
title: Salesforce Billing Custom Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng-custom-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-custom-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a177bc3d067ddae05c4b95d7fccf1c86fe827579202f4f23d969d1d9d35d07f
products:
  - Salesforce Billing
---

# Salesforce Billing Custom Objects

The Salesforce Billing data model provides custom objects to manage invoices, payments, and revenue.

**note:** The documentation in this developer guide is for the Salesforce Billing managed package. If you're looking for developer documentation for Revenue Cloud, see [Get Started with Revenue Cloud Developer Resources](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/rlm_get_started.htm).

-   **[blng__AccountBalanceSnapshot__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__accountbalancesnapshot__c.md)**  


    Represents a list of outstanding invoice debt within an account, grouped by the number of days past the due date. The account balance snapshot also includes the amounts of unapplied credit notes and payments within the same account.

-   **[blng__AgingBuckets__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__agingbuckets__c.md)**  


    Represents the outstanding invoices sorted into various aging periods.

-   **[blng__BalanceSnapShotRun__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__balancesnapshotrun__c.md)**  


    Represents the analysis of an account's invoices on a scheduled basis for past-due balances.

-   **[blng__BalanceSnapShotScheduler__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__balancesnapshotscheduler__c.md)**  


    Represents the Balance Snapshot Scheduler, which creates a Balance Snapshot Run to regularly analyze your account's invoices for past-due balances.

-   **[blng__BillingBatchJob__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__billingbatchjob__c.md)**  


    Represents a scheduled processing job that triggers recurring invoice batch runs and payment batch runs.

-   **[blng__BillingPrefix__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__billingprefix__c.md)**  


    Represents a prefix that can be appended to billing-related records for storage purposes.

-   **[blng__BillingRule__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__billingrule__c.md)**  


    Represents how and when billing must occur for products and services.

-   **[blng__BillingSchedule__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__billingschedule__c.md)**  


    Represents information about the order product that's invoiced based on the invoice plan billing frequency.

-   **[blng__BillingTransaction__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__billingtransaction__c.md)**  


    Represents information about each invoice plan line of a billing schedule. A billing transaction stores the billed amount based on the relationship between the invoice plan line’s commencement date and the order product’s service start and end dates. When a billing transaction is invoiced, Salesforce Billing copies data from the billing transaction to the invoice line.

-   **[blng__BillingTreatment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__billingtreatment__c.md)**  


    Represents information about how Salesforce Billing records billing rule actions in your finance books and general ledgers. Use billing treatments to specify an invoice plan and cancellation invoice plan for dynamic invoice plans. You can also set up the cancellation rule for amendment orders to override the package setting for the default cancel order rule.

-   **[blng__CreditNote__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__creditnote__c.md)**  


    Represents information about the amount that's used to reduce the amount that a buyer owes a seller under the terms of an earlier invoice. A credit note always decreases the balance of an invoice. Users can apply positive credit notes to positive invoices, for example, a $10 credit note reduces the balance of a $100 invoice line to $90.

-   **[blng__CreditNoteAllocation__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__creditnoteallocation__c.md)**  


    Represents allocation information about a credit note line that's been allocated to an invoice line.

-   **[blng__CreditNoteLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__creditnoteline__c.md)**  


    Represents product, service, adjustment, or tax line items that were included in a credit note.

-   **[blng__DebitNote__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__debitnote__c.md)**  


    Represents information about the positive balance change that you can allocate to an invoice line or a positive credit note line.

-   **[blng__DebitNoteLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__debitnoteline__c.md)**  


    Represents information about the amount that's allocated to increase the balance of an invoice line.

-   **[blng__FinanceBook__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__financebook__c.md)**  


    Represents the storage of financial transactions for reporting and recordkeeping.

-   **[blng__FinancePeriod__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__financeperiod__c.md)**  


    Represents a reference object that stores lookups to all accounting or revenue transactions that occur within a specific period.

-   **[blng__GLAccount__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__glaccount__c.md)**  


    Represents the accounting journal entries in a General Ledger (GL) account. You can define both a credit GL account and a debit GL account as endpoints for these entries. These GL accounts, along with all associated records, can later be exported to an external GL bookkeeping system.

-   **[blng__GLRule__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__glrule__c.md)**  


    Represents how transactions are recorded and categorized in the General Ledger (GL).

-   **[blng__GLTreatment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__gltreatment__c.md)**  


    Represents the lookups to a credit General Ledger (GL) account and a debit GL account. These lookups establish a relationship between your transaction and your GL accounts.

-   **[blng__Invoice__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoice__c.md)**  


    Represents a financial document describing the total amount a buyer must pay for provided goods or services.

-   **[blng__InvoiceLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoiceline__c.md)**  


    Represents the amount that a buyer must pay for a product, service, or fee. Invoice lines are created based on the amount of an order line.

-   **[blng__InvoicePlan__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoiceplan__c.md)**  


    Provides billing schedules with customizable billing frequencies. The invoice plan allows for non-standard billing intervals, skipping traditional monthly or quarterly cycles. For instance, the first payment occurs ten days after the sale, with the second payment two months later.

-   **[blng__InvoicePlanLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoiceplanline__c.md)**  


    Represents the custom behavior for a single invoice transaction. An invoice plan contains the invoice plan lines.

-   **[blng__InvoiceRun__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoicerun__c.md)**  


    During an invoice batch run, all billing schedules that meet the specified criteria are processed, resulting in the generation of invoices.

-   **[blng__InvoiceScheduler__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoicescheduler__c.md)**  


    Represents whether and when an order product gets invoiced.

-   **[blng__LegalEntity__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__legalentity__c.md)**  


    Represents the way an organization is structured. An organization can be a single legal entity or it can comprise more than one legal entity.

-   **[blng__Payment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__payment__c.md)**  


    Represents a single event when a shopper makes a payment. For credit cards, this event is a payment capture or payment sale, but it doesn't appear on the shopper's credit card statement.

-   **[blng__PaymentAllocationDebitNoteLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentallocationdebitnoteline__c.md)**  


    Represents an individual line item on a debit note allocated to a payment, used to track and manage payment allocations against debit notes for maintaining accurate financial records.

-   **[blng__PaymentAllocationInvoice__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentallocationinvoice__c.md)**  


    Represents the allocation of payments to specific invoices. This object is used to track and manage how payments are applied to outstanding invoices, ensuring accurate financial records and reporting.

-   **[blng__PaymentAllocationInvoiceLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentallocationinvoiceline__c.md)**  


    Represents the allocation of a payment to a specific invoice line. This object helps in tracking how payments are distributed across different invoice lines.

-   **[blng__PaymentAuthorization__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentauthorization__c.md)**  


    Represents the process of securing authorization from a customer's bank or credit card issuer to charge a specific amount to their account, verifying the availability of sufficient funds or credit.

-   **[blng__PaymentGateway__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentgateway__c.md)**  


    Represents the connection to an external payment gateway.

-   **[blng__PaymentGatewayConfig__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentgatewayconfig__c.md)**  


    Represents the configuration for integrating Salesforce Billing with a payment gateway.

-   **[blng__PaymentMapping__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentmapping__c.md)**  


    Represents the process of associating payment types, methods, or purposes with other information.

-   **[blng__PaymentMethod__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentmethod__c.md)**  


    Represents the storage of information about different payment methods used by customers.

-   **[blng__PaymentRun__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentrun__c.md)**  


    Represents a batch processing job in Salesforce Billing. During a payment run, all payment schedules that meet the specified criteria are processed, resulting in the collection of payments.

-   **[blng__PaymentScheduler__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentscheduler__c.md)**  


    Represents automating payment runs by creating payment schedulers, which process the payment runs on a recurring basis.

-   **[blng__PaymentTerms__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentterms__c.md)**  


    Represents the period customers have to pay for an invoiced order product.

-   **[blng__PaymentTransaction__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymenttransaction__c.md)**  


    Represents the payment transactions associated with a payment.

-   **[blng__Refund__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__refund__c.md)**  


    Represents a refund made against a payment.

-   **[blng__RefundLineCreditNoteLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__refundlinecreditnoteline__c.md)**  


    Represents a relationship between a refund line and a credit note line.

-   **[blng__RefundLinePayment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__refundlinepayment__c.md)**  


    Represents a portion of a refund that’s applied to or unapplied from a payment. One refund line can represent the full amount of a refund.

-   **[blng__RevenueAdjustment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenueadjustment__c.md)**  


    Represents the adjustment to increase, decrease, or transfer the available balance between revenue schedules when actual revenue differs from the initial revenue schedule.

-   **[blng__RevenueAdjustmentLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenueadjustmentline__c.md)**  


    Represents a type of revenue schedule balance change. You can have multiple adjustment lines that each target a different revenue schedule.

-   **[blng__RevenueAgreement__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenueagreement__c.md)**  


    Represents the objects with a revenue schedule related list. The revenue agreement is useful for grouping revenue schedules related to the same transaction, so that you can quickly evaluate revenue amounts for that transaction.

-   **[blng__RevenueDistributionMethod__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenuedistributionmethod__c.md)**  


    Represents how the revenue of a company is spread over a specific period.

-   **[blng__RevenueRecognitionRule__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenuerecognitionrule__c.md)**  


    Represents the creation of a revenue schedule for an invoiced order product or invoice line.

-   **[blng__RevenueRecognitionTreatment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenuerecognitiontreatment__c.md)**  


    Represents how and where the revenue of a product is recognized.

-   **[blng__RevenueSchedule__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenueschedule__c.md)**  


    Represents the fields that you can use to review the amount of revenue already distributed and remaining to be allocated. A revenue schedule is associated with a revenue transaction.

-   **[blng__RevenueTransaction__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenuetransaction__c.md)**  


    Represents the revenue transactions made against an order product.

-   **[blng__SubInvoiceLine__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__subinvoiceline__c.md)**  


    Represents a detailed line item within an invoice that breaks down the provided charges or services.

-   **[blng__TaxConfig__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxconfig__c.md)**  


    Represents the tax configuration associated with a billing schedule.

-   **[blng__TaxIntegration__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxintegration__c.md)**  


    Represents the interaction between Salesforce and external tax calculation services or systems.

-   **[blng__TaxRate__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxrate__c.md)**  


    Represents a tax rate for a tax code and country.

-   **[blng__TaxRule__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxrule__c.md)**  


    Represents how Salesforce Billing processes tax for the transactions. All products that must be billed require a lookup to a tax rule.

-   **[blng__TaxTreatment__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxtreatment__c.md)**  


    Represents how Salesforce and external engines calculate taxes, and the tax engine to use for tax calculation.

-   **[blng__Usage__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__usage__c.md)**  


    Represents the amount of service consumed over a period of time.

-   **[blng__UsageSummary__c](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__usagesummary__c.md)**  


    Represents the total quantity and value of related usages, and the date ranges for including usage records.


