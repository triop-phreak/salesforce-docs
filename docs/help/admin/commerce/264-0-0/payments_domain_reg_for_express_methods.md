---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecceb2462faf5d565c116a9650907c778fd231d911e3f2a284447f00ccbb0a72
title: Domain Registration for Apple Pay, Google Pay, and Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_domain_reg_for_express_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_domain_reg_for_express_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4602c57729d4dd2e3878a5942568aabdd6bf2961a1976d81ff1b091cea9af38
description: To accept Apple Pay, Google Pay, or Link (Stripe only) as payment methods, register your store’s domain name with Stripe or Adyen. Register your domain for each Salesforce Payments merchant account that accepts one of these payment methods. For example, to support Apple Pay on 25 merchant accounts, register 25 times.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Domain Registration for Apple Pay, Google Pay, and Link

To accept Apple Pay, Google Pay, or Link (Stripe only) as payment methods, register your store’s domain name with Stripe or Adyen. Register your domain for each Salesforce Payments merchant account that accepts one of these payment methods. For example, to support Apple Pay on 25 merchant accounts, register 25 times.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If your Payments merchant accounts are linked to Stripe, see Stripe's instructions [Register domains for payment methods](https://docs.stripe.com/payments/payment-methods/pmd-registration).

If your Payments merchant accounts are linked to Adyen, see Adyen's instructions [Add payment methods to your account](https://docs.adyen.com/payment-methods/add-payment-methods/).

Register all domains individually, including subdomains. For example, if you register the domain mysite.com, the methods don't automatically work for the subdomain mybrand.mysite.com.

#### See Also

- [Prepare Your Org for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&language=en_US)