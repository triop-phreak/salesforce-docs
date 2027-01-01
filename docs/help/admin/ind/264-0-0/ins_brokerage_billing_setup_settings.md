---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfb7e0e45eb7fb6ad2333c1cb4111876d2b7a5dfd2eb07df9672d06422c44ffc
title: Billing Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db8671a454858f9e6d5df725978778419a464fa259f84969412ca95e460e0d30
description: Control how invoices, payments, credits, documents, and accounting records are processed after billing is enabled. These settings determine how billing transactions are generated, delivered, settled, and recorded in downstream financial systems.
products:
  - Insurance
release: "264"
---
# Billing Settings

Control how invoices, payments, credits, documents, and accounting records are processed after billing is enabled. These settings determine how billing transactions are generated, delivered, settled, and recorded in downstream financial systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Configure these settings before running billing operations to ensure consistent automation and accurate financial outcomes.

## Payment Features

[Set up Billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_configure.htm&type=5&language=en_US) to automatically create [payment schedules and payment schedule items](https://help.salesforce.com/s/articleView?id=ind.billing_payment_schedules_and_payment_schedule_items_auto_manual.htm&type=5&language=en_US) for posted invoices, [share payment accounts](https://help.salesforce.com/s/articleView?id=ind.billing_configure_salesforce_payments.htm&type=5&language=en_US), [retry failed payments](https://help.salesforce.com/s/articleView?id=ind.billing_retry_failed_payments.htm&type=5&language=en_US), and [apply credits and payments to settle the balances of invoices or invoice lines](https://help.salesforce.com/s/articleView?id=ind.billing_rules_based_credits_payments_application.htm&type=5&language=en_US).

## Convert Negative Invoice Lines to Credit Memo Lines

Enable this setting to [automatically convert negative invoice lines into credit memo lines](https://help.salesforce.com/s/articleView?id=ind.billing_setup_negative_invoice_lines_conversion_to_credit_memo_lines.htm&type=5&language=en_US) after an invoice is posted. This behavior creates a credit memo linked to the original invoice, reverses negative amounts for accurate revenue recognition, standardizes adjustments from endorsements or cancellations, and allows credit memos to be applied to other open invoices

## Document Generation

[Enable this setting](https://help.salesforce.com/s/articleView?id=ind.billing_setup_document_generation.htm&type=5&language=en_US) to [generate PDF documents](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_document_generation_batch_and_single.htm&type=5&language=en_US) for invoices and invoice previews. This setting supports batch invoice generation, on-demand document creation, and invoice previews.

## Configure Email Delivery Settings

[Enable this setting](https://help.salesforce.com/s/articleView?id=ind.billing_setup_email_delivery.htm&type=5&language=en_US) to send emails with invoice information along with invoice PDF documents to your customers.

## Select Default Email Template

Specifies the [default email template](https://help.salesforce.com/s/articleView?id=ind.billing_document_generation_default_invoice_template.htm&type=5&language=en_US) to be used when sending invoice emails.

## Configure Gapless Sequential Numbering for Billing

[Enable this setting](https://help.salesforce.com/s/articleView?id=ind.billing_setup_sequential_numbering_features.htm&type=5&language=en_US) to apply unique, gapless sequence numbers to transaction records to ensure financial compliance and a clear audit trail. You can also mandate assigning an invoice number to every posted invoice.

## Create Transaction Journals for Transactions

[Enable this setting](https://help.salesforce.com/s/articleView?id=ind.billing_setup_financial_accounting_features.htm&type=5&language=en_US) to automatically create Transaction Journal records when billing transactions are created or updated. After enabling this setting, you must make sure that your Accounts Receivables admin creates [general ledger accounts, define general ledger account assignment rules, and configure criteria for billing transactions](https://help.salesforce.com/s/articleView?id=ind.billing_setup_financial_accounting_features.htm&type=5&language=en_US).

## Manage Billing Disputes and Service Requests

[Enable this setting](https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_enable.htm&type=5&language=en_US) to track and resolve billing inquiries, service requests, and invoice disputes.