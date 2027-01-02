---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a5531a3917113260a6de3baab32c57bfcef6fd8e2d9cf2409529b6052900b0
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/billing-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7919f83c912fa5112a02b647ad30c336645b5384621c225792f0442418ef10f7
products:
  - Revenue Cloud
---

# Resources

Learn more about the available Billing API resources.

-   **[Sequence Gap Reconciliation (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-sequences-gap-reconciliation.md)**  


    Restore a missing sequence value identified by using this API in gapless-enabled sequences. This sequence value can be used later in the subsequent sequence policy numbering, ensuring there are no gaps.

-   **[Sequence Assignment (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-sequences-assignment.md)**  


    Assign sequence pattern values to objects based on the configured sequence policy.

-   **[Batch Invoices Document Generation (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-invoice-batch-docgen.md)**  


    Asynchronously generate PDF documents for the invoices that are in the `Draft` or `Posted` status and are associated with an invoice batch run record.

-   **[Batch Invoices Document Generation Retry (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-invoice-batch-docgen-retry.md)**  


    Asynchronously regenerate PDF documents for the invoices that are in the `Draft` or `Posted` status and failed in an earlier invoice batch run.

-   **[Batch Invoices Draft to Posted Status (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-batch-draft-invoices-to-posted.md)**  


    Update a batch of invoices from `Draft` to `Posted` status for a credit memo application.

-   **[Batch Invoice Scheduler (POST, PUT)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-an-invoice-scheduler.md)**  


    Create or update an invoice scheduler to automatically generate invoices. Use the criteria and filters of the invoice scheduler to set up the invoice run schedules based on your requirements.

-   **[Batch Payment Scheduler (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-payment-scheduler.md)**  


    Create a payment scheduler to automate and process payment runs on a recurring basis.

-   **[Billing Arrangement (GET)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-get-billing-arrangement.md)**  


    Retrieve a billing arrangement and its associated billing arrangement lines.

-   **[Billing Schedule Recovery List (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-recover-billing-schedules.md)**  


    Recover the latest generated invoice associated with the billing schedules in the `Error` or `Processing` status.

-   **[Composite Collection Plan Creation (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-collections-composite-collection-plan.md)**  


    Create one or more collection plans, each with its collection plan items, in a single request.

-   **[Create Billing Schedules for Orders (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-billing-schedules.md)**  


    Generate billing schedules for orders by using context service.

-   **[Create Sequence Policy (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-sequence-policy.md)**  


    Create a sequence policy to configure a unique, sequential number for posted invoices or credit memos.

-   **[Create Standalone Billing Schedules (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-billing-schedules-from-any-transaction.md)**  


    Generate billing schedules from any internal or external transaction by using context service.

-   **[Create and Apply Credit Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-and-apply-a-credit-memo.md)**  


    Create a credit memo and apply it to an invoice. The credit memo can fully or partially credit the invoice.

-   **[Apply Credit Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-credit-memo-apply.md)**  


    Adjust or correct already issued invoices by applying an existing credit memo to an invoice.

-   **[Unapply Credit Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-credit-memo-invoice-application-unapply.md)**  


    Unapply a credit memo from an invoice and return the invoice and the credit memo to their pre-application states.

-   **[Apply Credit Memo Line (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-credit-memo-line-level-apply.md)**  


    Adjust or correct already issued invoices by applying an existing credit memo line to an invoice line.

-   **[Unapply Credit Memo Line (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-credit-memo-line-level-unapply.md)**  


    Unapply a credit memo line from an invoice line and return the invoice line and the credit memo line to their pre-application states.

-   **[Generate On-Demand Invoice Document (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-generate-documents.md)**  


    Generate an invoice document for a record, and update any junction object record.

-   **[Generate Account Statement (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-generate-account-statement.md)**  


    Generate comprehensive account statement with transaction history and balance information.

-   **[Invoice Creation (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-invoices-from-billing-schedules.md)**  


    Create an invoice for an account, order, or a list of billing schedules.

-   **[Invoice Draft to Posted Status (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-draft-to-posted-invoice.md)**  


    Update the status of the invoice from Draft to Posted.

-   **[Invoice Ingestion (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-invoices-ingestion.md)**  


    Ingest or generate an invoice from an internal or external billing transaction data.

-   **[Invoice Estimated Tax Calculation (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-calculate-estimated-tax.md)**  


    Calculate estimated tax for invoices with invoice lines that have the `TaxProcessingStatus` as either `Pending` or `Estimated`.

-   **[Invoice Preview (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-preview-invoices.md)**  


    Generate preview invoices, which includes the estimated tax amounts, for a billing transaction for the next two billing periods.

-   **[Invoice Run Recovery (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-recover-errored-invoices-batch-run.md)**  


    Recover records associated with a failed invoice run. Recovery is required only when billing schedules remain in the `Processing`, `Void In Progress`, or `Error` status.

-   **[Negative Invoice Lines to Credit Conversion (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-convert-negative-invoice-lines-to-credit.md)**  


    Convert a list of invoice lines with a negative amount into a posted credit memo. This conversion is applicable for a single invoice at a time.

-   **[Payment Line Apply (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-payment-line-apply.md)**  


    Allocate the balance of a payment to reduce the balance of an invoice. The response includes an ID of the payment line invoice or payment line invoice line that represents the payment balance allocated against the invoice.

-   **[Payment Line Unapply (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-payment-line-unapply.md)**  


    Revert the application of a payment line from an invoice, and return the payment and invoices to their preapplication state. Use this API to correct an input during the payment application process.

-   **[Payment Scheduler Update (PATCH)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-update-payment-scheduler.md)**  


    Activate or deactivate a payment scheduler. You can set the status of a payment scheduler to `Active`, `Canceled`, `Draft`, or `Inactive`.

-   **[Post a Draft Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-post-draft-credit-memo.md)**  


    Post a draft credit memo to a credit memo record for review and approval.

-   **[Rules Application (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-rules-application.md)**  


    Apply payments and credits to an account's invoices based on specified rules defined on the Billing Settings page.

-   **[Posted Invoice List Write-Off (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-write-off-invoices.md)**  


    Create credit memos with the total charge amount on the invoice as the write-off amount and close the invoice.

-   **[Void a Posted Invoice (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-void-a-posted-invoice.md)**  


    Void a posted invoice to rebill the customer, if necessary.

-   **[Refund Line Apply (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-apply-refund-to-payment.md)**  


    Make a refund transaction against a payment.

-   **[Send Emails for Posted Invoices (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-send-email-for-invoice-batch-run.md)**  


    Send emails for the posted invoices of a specified invoice batch run ID.

-   **[Resume Billing (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-resume-billing.md)**  


    Resume billing for billing schedule groups or an account that’s currently on hold.

-   **[Suspend Billing (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-suspend-billing.md)**  


    Suspend billing for billing schedule groups or an account for a predefined period.

-   **[Standalone Credit Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-create-a-standalone-credit-memo.md)**  


    Create a credit memo without applying it to an invoice. You can credit the invoice at a later date.

-   **[Billing Checkout (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-billing-checkout.md)**  


    Create a unified checkout transaction that generates billing schedules, an invoice, and an optional payment in a single request.

-   **[Tax Calculation (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-calculate-taxes.md)**  


    Calculate tax for a transaction.

-   **[Update Sequence Policy (PATCH)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-update-sequence-policies.md)**  


    Update the settings of a sequence policy that defines how unique, sequential numbers are generated by using specific patterns, values, and filters.

-   **[Void Posted Credit Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-void-posted-credit-memo.md)**  


    Void a credit memo in posted state.

-   **[Refund Credit Memo (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-refund-credit-memo.md)**  


    Initiate a refund against a credit memo.


