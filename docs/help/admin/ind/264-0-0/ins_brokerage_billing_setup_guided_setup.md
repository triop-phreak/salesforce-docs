---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0549484bb90303ac079d0ad8f0eb8e4fd755011b38e5fb2931673fcd497a798
title: Guided Setup for Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bbc3bb04d8657240102be39d38a0fdd497c80761b6e62536a846edc658e52c5
description: Admins can use the Billing Guided Setup for a ‌ step-by-step guidance to complete key tasks that are required to set up Billing.
products:
  - Insurance
release: "264"
---
# Guided Setup for Billing

Admins can use the Billing Guided Setup for a ‌ step-by-step guidance to complete key tasks that are required to set up Billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

- **[Billing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_prerequisites.htm&release=264.0.0&type=5)**  
    Set up billing users, assign relevant permission sets, and define billing rules for your products. This step makes sure that authorized personnel manage the billing operations according to clearly defined rules, which boosts both security and accuracy.
- **[Tax Configuration](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_tax_configuration.htm&release=264.0.0&type=5)**  
    In Agency Billing, taxes are modeled using Insurance Policy Surcharge records and are applied during billing. The billing system distributes these tax amounts across invoices based on the selected billing model, such as one-time, term-based, or milestone (hybrid) billing, while considering proration and rounding rules.
- **[Invoice Configuration](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_invoice_config.htm&release=264.0.0&type=5)**  
    Schedule and manage invoice runs to streamline the invoicing process.
- **[Accounting Configuration](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_accounting_configuration.htm&release=264.0.0&type=5)**  
    Create accounting periods and assign legal entities to accounting periods. Accounting Periods define the time frames used for financial reporting and accounting activities, such as months, quarters, and fiscal years. These periods determine how and when invoices, and payments are entered into the transaction journal.
- **[Currency Configuration](https://help.salesforce.com/s/articleView?id=ind.ins_broekrage_billing_setup_currency_configuration.htm&release=264.0.0&type=5)**  
    View transaction amounts not only in the transactional currency but also in your corporate currency. Enable multiple currencies and Advanced Currency Management. Then, turn on the Billing feature to convert and store transaction amounts in your corporate currency.
- **[Billing Advanced Features](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_advanced_features.htm&release=264.0.0&type=5)**  
    Billing Advanced Features extend standard billing capabilities to support complex and specialized billing scenarios in insurance operations.
- **[Payment Configuration](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_payment_configuration.htm&release=264.0.0&type=5)**  
    Set up payment processing for your billing transactions. Configure native payment gateways, payment schedule policies, payment schedules, and related payment records. Then, schedule payment batch runs to process payments and apply them to invoices or invoice lines.