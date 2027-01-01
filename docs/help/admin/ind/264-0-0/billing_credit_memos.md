---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e8a7c59440804f4327af4b926acd428a867c9f7c0f8799256ffc6edb7274c4f
title: Manage Credit Memos in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_credit_memos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6da5084fd46bbbc0f87068969cedc0d9b2549996cbe868f3734871505d0f546
description: Create and apply credit memos to decrease the balance of invoices when the quantity or price of orders are amended.
products:
  - Revenue Cloud
release: "264"
---
# Manage Credit Memos in Revenue Cloud

Create and apply credit memos to decrease the balance of invoices when the quantity or price of orders are amended.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

This flowchart shows how a user with the Credit Memo Operations User permission set can use credit memos in Revenue Cloud.

![Business process for using Payments in Billing by a Payment Operations user](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_credit_memo_process_flow.png)

- **[About Credit Memos](https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos_explain.htm&release=264.0.0&type=5)**  
    A credit memo is a document issued by a seller to a buyer to acknowledge a reduction in the amount owed by the customer.
- **[Credit Memo Data Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_data_model_credit_memo.htm&release=264.0.0&type=5)**  
    The Credit Memo data model depicts the objects and their relationships to adjust invoices through credit amounts for returns, overcharges, or other billing discrepancies.
- **[Set Up Credit Memo Features](https://help.salesforce.com/s/articleView?id=ind.billing_setup_credit_memo_features_enable.htm&release=264.0.0&type=5)**  
    Set up Billing to automatically create credit memos from negative invoice lines and apply them to settle outstanding invoice balances, and to configure whether credits apply to invoices or invoice lines.
- **[Create and Apply Standalone Credit Memos](https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos_standalone_user_interface_create.htm&release=264.0.0&type=5)**  
    Create individual credit memos to efficiently provide credits to your customers. Apply these credits to the relevant customer invoice.
- **[Create and Apply Credit Memos to Invoice Lines](https://help.salesforce.com/s/articleView?id=ind.billing_create_and_apply_credit_memos.htm&release=264.0.0&type=5)**  
    Generate credit memos for an account and apply them to invoice and invoice lines that belong to the same account.
- **[Void or Recover Credit Memos](https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos_void_recover.htm&release=264.0.0&type=5)**  
    Fix credit memos that are Pending or Error status by recovering them. You can also void an unapplied posted credit memo and reverse the credit by creating a corresponding debit memo.
- **[Automatic Conversion of Negative Invoice Lines into Credit Memo Lines](https://help.salesforce.com/s/articleView?id=ind.billing_setup_negative_invoice_lines_conversion_to_credit_memo_lines.htm&release=264.0.0&type=5)**  
    In certain billing scenarios, an invoice line can be generated with a negative charge amount. This typically occurs when you amend an order to decrease the quantity of a product and generate an invoice for the amended product, or generate an invoice for an order product that has a negative price. Automate conversion of large volumes of such negative invoice lines to credit memo lines, and the application of these credit memo lines to invoices.
- **[Automatic Application of Credits to Settle Invoice Balances](https://help.salesforce.com/s/articleView?id=ind.billing_setup_apply_credits_to_posted_invoices.htm&release=264.0.0&type=5)**  
    Eliminate the need to manually apply credit memos by automatically applying available credit memo balances to settle the balances of posted invoices.
- **[Manage Credit Memos by Using APIs or Flow Actions](https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos_apis_and_actions.htm&release=264.0.0&type=5)**  
    Use APIs or Flow actions to create credit memos, apply credit memos to invoices, unapply already applied credits from invoices, and convert negative invoice lines into posted credit memos.
- **[Results of Credit Memo Application](https://help.salesforce.com/s/articleView?id=ind.billing_credit_application_results.htm&release=264.0.0&type=5)**  
    After posted invoices are generated, credits are applied based on the credit application level.