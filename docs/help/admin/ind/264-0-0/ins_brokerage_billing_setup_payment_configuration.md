---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93623ed4e66d5a29b739874209f8b3fc99c6ec376804f964b853a4de74d14679
title: Payment Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_payment_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_payment_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57f4861ab328d39ed419a049a908e35a033bc9aec318c3e1b62c9e6cf0c1f395
description: Set up payment processing for your billing transactions. Configure native payment gateways, payment schedule policies, payment schedules, and related payment records. Then, schedule payment batch runs to process payments and apply them to invoices or invoice lines.
products:
  - Insurance
release: "264"
---
# Payment Configuration

Set up payment processing for your billing transactions. Configure native payment gateways, payment schedule policies, payment schedules, and related payment records. Then, schedule payment batch runs to process payments and apply them to invoices or invoice lines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

- **[Configure Native Payment Gateways](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_native_payment_gateways.htm&release=264.0.0&type=5)**  
    Configure native payment gateways to enable Salesforce Payments for billing transactions. Salesforce Payments requires an Experience Cloud site to support secure payment processing and guest access to payment APIs.
- **[Configure Third-Party Payment Gateways](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_third_party_payment_gateways.htm&release=264.0.0&type=5)**  
    Bring your own third-party payment gateways to process payments and issue refunds.
- **[Configure Payment Schedule Policies](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_payment_schedule_policies.htm&release=264.0.0&type=5)**  
    Payment schedules contain information about a set of payments that a customer wants to pay at different times for a certain record. A payment schedule contains one or more payment schedule items, where each item represents one payment to be processed.
- **[Configure Payment Batch Runs](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_payment_batch_runs.htm&release=264.0.0&type=5)**  
    At the start time of the payment scheduler, payment batch runs start processing payment schedule items based on the defined criteria.