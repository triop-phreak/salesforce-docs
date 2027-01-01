---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abd206ce8361de6950d0d6aba42a77526f63e777dd980254fe1dcc4871cb0faf
title: Automate Payment Reconciliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payment_reconciliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef9f54b3599b1a56c8bd02932a76a5d73ae6b47d1e18d044a22153d95a61a2b5
description: Accelerate cash collection by automating payment reconciliation between the payment advice records your customers send and the payment proofs your bank confirms. Billing uses Document AI to extract payment data from payment advice documents, lockbox files, or emails, and automatically matches the payment data against payment proofs such as bank statements. Your accounts receivable team can then review all matched and unmatched transactions.
products:
  - Revenue Cloud
release: "264"
---
# Automate Payment Reconciliation

Accelerate cash collection by automating payment reconciliation between the payment advice records your customers send and the payment proofs your bank confirms. Billing uses Document AI to extract payment data from payment advice documents, lockbox files, or emails, and automatically matches the payment data against payment proofs such as bank statements. Your accounts receivable team can then review all matched and unmatched transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Payment Reconciliation Workflow

When a customer pays, you often receive two kinds of documents–a payment advice and a payment proof. A payment advice such as a remittance advice lists what the customer claims to pay. A payment proof, such as a bank statement, confirms what the bank received. Payment reconciliation ingests both document types, extracts the data, and compares it with your invoices. It then matches a customer’s payment advice with the bank’s payment proof and with open invoices, so that each payment can be applied to the correct account and invoice amount.

The end-to-end process involves these stages.

- [Set up a Salesforce CRM connection](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_data_connection.htm&language=en_US) in a Data 360 org. Ingest payment advice and payment proof documents from an external source, such as Google Drive, into Data 360.
- [Use Document AI in Data 360 to extract structured data](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_document_ai.htm&language=en_US) from the unstructured documents.
- [Create a custom batch data transform](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_batch_transform.htm&language=en_US) to transform the text and numeric data parsed by Document AI into valid data types required for payment reconciliation in Billing. Map the output of the custom batch data transform to the out-of-the-box data model objects (DMO).
- [Create a vector search index](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_vector_search.htm&language=en_US) to enhance searchability of the data.
- [Set up the Ingestion API connector.](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_ingestion_api.htm&language=en_US)
- [Deploy the payment reconciliation data kit.](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_deploy_data_kit.htm&language=en_US)
- [Run the batch data transforms for payment reconciliation, and then review the matched and unmatched results.](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_run.htm&language=en_US)

- **[Understand How Payment Reconciliation Evaluates a Match](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_match_evaluation.htm&release=264.0.0&type=5)**  
    Payment reconciliation first checks whether the currency ISO code matches between the payment advice and payment proof documents. If yes, then it compares each payment against three criteria and records how closely the values align, so your accounts receivable team can review the results.
- **[Understand Why Document AI Extracts a Payment Advice Into Two Tables](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_document_ai_two_tables.htm&release=264.0.0&type=5)**  
    When Document AI processes a payment advice, it writes the data into two related tables, but it writes a payment proof into one. Understand why before you configure the output data lake objects (DLOs).
- **[Understand How Document AI Maps the Payment Advice Into Tables and Columns](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_document_ai_tables_columns.htm&release=264.0.0&type=5)**  
    Consider the sample payment advice (such as a remittance advice) and the sample payment proof (such as a bank statement) for a single $10,000 bank transfer from Acme Corp against two invoices. Document AI reads each document and writes the values into the corresponding columns.
- **[Set Up Payment Reconciliation](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup.htm&release=264.0.0&type=5)**  
    Set up payment reconciliation by preparing your payment data in Data 360 and deploying the payment reconciliation data kit that Billing uses to match payments against your invoices.
- **[Reconcile Payments and Review Results](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_run.htm&release=264.0.0&type=5)**  
    Payment reconciliation connects the data you prepared in Data 360 with your billing records. After you share your payment advice and payment proof documents through the connector of your choice, Data 360 ingests them, Document AI extracts the data, and your batch data transforms convert it into the fields that Billing needs. When you run the reconciliation transforms, Billing pulls in this data, matches each payment advice against the bank’s payment proof and your open invoices, and creates reconciliation records. Your accounts receivable team then reviews the matched and unmatched records.
- **[Troubleshoot Common Payment Reconciliation Issues](https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_troubleshooting.htm&release=264.0.0&type=5)**  
    Resolve common issues that can occur when you set up and run payment reconciliation, such as connector failures, missing data, a stale Process Content refresh, or empty Document AI output.

#### See Also

- [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US)
- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&language=en_US)