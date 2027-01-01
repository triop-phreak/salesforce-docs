---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb0e06196fecc80e990ddc259bf5fa0c5cd181c7bc19d17b6313d8c1814cf0ee
title: Payments for Order on Behalf Of
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_payments_oobo.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_payments_oobo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ace3d98babd48a0665548218cee62128230c2ea5a18b197bc940e8d698bd09
description: Processing payments is an integral part of the Order on Behalf Of process. Whether you’re using Order Entry or OOBO with Order Management, you need a payment service. You can find payment activity in the order payment summary for each order.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Payments for Order on Behalf Of

Processing payments is an integral part of the Order on Behalf Of process. Whether you’re using Order Entry or OOBO with Order Management, you need a payment service. You can find payment activity in the order payment summary for each order.

### Required Editions

Previous step: [Add a Web Store Inventory Source for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_webstore_inventory_source_oobo.htm&release=264.0.0&type=5 "To use reservations when placing an order on behalf of a shopper, add a web store inventory source. Reservations help reduce out-of-stock errors by holding a product as soon as it’s placed in a cart.")

See all steps in [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

There are three ways to configure a payment service. You can use Salesforce Payments, you can use an AppExchange service, or you can configure your own. Depending on what Commerce product you’re using, the setup can vary.

To configure a payment service for B2B or D2C Commerce, first add a payment service for store checkout. If you’re using Salesforce Payments, add a payment service before connecting Salesforce Payments to Order on Behalf Of.

To configure a payment gateway for B2C Commerce, either configure Salesforce Payments for OOBO or set up a payment service.

Before configuring Salesforce Payments to work with B2C, B2B, or D2C Commerce, ensure you’ve fully installed and implemented Salesforce Payments.

- **[Salesforce Payments for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_salesforce_payments_oobo.htm&release=264.0.0&type=5)**  
    Place orders on behalf of customers seamlessly with Salesforce Payments.
- **[Configure a Payment Gateway for Order on Behalf Of (B2C Only)](https://help.salesforce.com/s/articleView?id=commerce.om_manually_configure_payment_gateway_oobo.htm&release=264.0.0&type=5)**  
    If you don’t use Salesforce Payments, you can configure a payment gateway to manage payments. Payment packages for some vendors are available on AppExchange.

#### See Also

- [External Payments for Order on Behalf Of](https://developer.salesforce.com/docs/atlas.en-us.order_management_developer_guide_html.meta/order_management_developer_guide_html/order_management_oobo_external_payments.htm)
- [Video: Order on Behalf Of Setup](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2)
- [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.")