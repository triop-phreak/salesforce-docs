---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69dba22055d5bc7816346340c29b0804adf282d3393453ae59bcb86282b9a6ea
title: Configure Native Payment Gateways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_native_payment_gateways.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_native_payment_gateways.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d2d45fcbdbbe5509f7c7a977c5ddd78a3b34b074d2a051e544b81103253c08e
description: Configure native payment gateways to enable Salesforce Payments for billing transactions. Salesforce Payments requires an Experience Cloud site to support secure payment processing and guest access to payment APIs.
products:
  - Insurance
release: "264"
---
# Configure Native Payment Gateways

Configure native payment gateways to enable Salesforce Payments for billing transactions. Salesforce Payments requires an Experience Cloud site to support secure payment processing and guest access to payment APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Before you begin, review and complete the prerequisites listed in [Configure Salesforce Payments](https://help.salesforce.com/s/articleView?id=ind.billing_configure_salesforce_payments.htm&type=5&language=en_US). The setup includes:

- [Creating and activating an Experience Cloud site](https://help.salesforce.com/s/articleView?id=commerce.payments_data_channel_setup.htm&type=5&language=en_US)
- [Enabling Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.payments_enable_in_setup.htm&type=5&language=en_US)
- [Configuring Merchant Payment Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_merchant_accounts.htm&type=5&language=en_US)
- This topic covers configuration for Salesforce Payments only. If you use an external payment provider, contact your implementation partner for setup guidance.