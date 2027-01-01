---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 393f0881bd716f89fd621f168e536472fe30d78a92b5a03e40c768b9831e3408
title: Set Up Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_turnon.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_turnon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11fc755272ab8ba468fee606233159adef7ef6d657c21bd2a4966e78375a48f9
description: Enable Billing, assign the required permission sets, and set up features for using billing for insurance policies.
products:
  - Insurance
release: "264"
---
# Set Up Billing

Enable Billing, assign the required permission sets, and set up features for using billing for insurance policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

[Turn on Billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup_enable.htm&type=5&language=en_US) to start using billing features.

- **[Billing Settings](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_settings.htm&release=264.0.0&type=5)**  
    Control how invoices, payments, credits, documents, and accounting records are processed after billing is enabled. These settings determine how billing transactions are generated, delivered, settled, and recorded in downstream financial systems.
- **[Guided Setup for Billing](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_guided_setup.htm&release=264.0.0&type=5)**  
    Admins can use the Billing Guided Setup for a ‌ step-by-step guidance to complete key tasks that are required to set up Billing.
- **[Payment Term](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_payment_term.htm&release=264.0.0&type=5)**  
    A Payment Term defines the period of time a customer has to pay an invoice. It determines the invoice due date and is calculated based on the configuration of the Payment Term and its related Payment Term Items. Payment Terms help standardize how due dates are calculated across invoices and billing scenarios.
- **[Product Selling Model](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_psm.htm&release=264.0.0&type=5)**  
    Product selling models define how products are sold and billed. This is a Revenue Cloud concept that works in conjunction with Product Catalog Management to determine how products are structured, priced, and invoiced.
- **[Proration Policy](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_proration_policy.htm&release=264.0.0&type=5)**  
    A proration policy defines the rules used to calculate charges for partial billing periods and to handle rounding differences when amounts are distributed across multiple billing periods.
- **[Configure Context Mappings for Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_context_mapping.htm&release=264.0.0&type=5)**  
    Configure and customize the context mappings that are used to create billing schedules.
- **[Configure Billing Type Eligibility](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_billing_type_eligibility.htm&release=264.0.0&type=5)**  
    Control which billing types are eligible for the Send to Billing action by configuring billing type eligibility in Agency Billing setup.
- **[Considerations for Policy and Underlying Structure](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_considerations_policy_structure.htm&release=264.0.0&type=5)**  
    Insurance policies can represent highly complex real-world risk structures involving multiple insured entities, assets, and coverages. Agency Billing is designed to work with this inherent complexity by leveraging the flexibility of the FSC Insurance data model. Understanding how policy structures are modeled and how billing interacts with those structures is essential to ensure accurate and predictable billing outcomes.