---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95279b0a51ab838502ef365a698bb03a3b606e037c67a172fbdc94c5aa2ea196
title: Add a Third-Party Payments Service for B2B Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_payment_service_thirdparty.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_payment_service_thirdparty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a889558e24a5ac4d3a82802675e97f066359a88b0ac23d85b846a10b85daa04
description: For a B2B store, instead of using Salesforce’s native payment service, you can use a third-party gateway adapter to integrate with your store's checkout process.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add a Third-Party Payments Service for B2B Checkout

For a B2B store, instead of using Salesforce’s native payment service, you can use a third-party gateway adapter to integrate with your store's checkout process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Click **Settings** | **Checkout**, and then click the **Payments** tab.
3. On the Alternate Provider tile, click **Select Provider**, and choose a gateway provider from a third-party package. If no adapter is listed, get one from AppExchange. See [Extend Your Org with AppExchange Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installed_packages.htm&language=en_US). Check the listings for a package that supports a B2B store. Alternatively, create one.
    - To integrate a third-party service without using AppExchange, see [Reference Implementations for B2B Commerce](https://github.com/forcedotcom/commerce-on-lightning/tree/main-2/examples/b2b/checkout/integrations).
    - To create a custom package, see [Payments Integration](https://developer.salesforce.com/docs/atlas.en-us.b2b2c_commerce.meta/b2b2c_commerce/1cb2c_payment_integration.htm) in the B2B Commerce Developer Guide.

After you configure your payment service, customize how you collect payment and billing details from your customers during checkout. See [Collect Payment Information During Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&language=en_US).