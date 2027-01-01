---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77612f95c19261ec196ec3087a2bac624d6c471948f2801a91fb2ea82be31cbe
title: Order on Behalf Of Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_on_behalf_of_setup_oobo.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a2265ca0aaf31852e6afcbef33dfba19224c08099b91525146a2e1ea133d494
description: After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order on Behalf Of Setup

After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_tip.png)

Tip For video instructions on the Order on Behalf Of setup, visit the Salesforce Support YouTube channel. See the [Order on Behalf Of](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2) series.

1. **[Set Up Prerequisites for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_complete_prereq_oobo.htm&release=264.0.0&type=5)**  
    There are a few prerequisites necessary before you can set up Order on Behalf Of for your org.
2. **[Configure a Delivery Method for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_delivery_methods_oobo.htm&release=264.0.0&type=5)**  
    To ensure that orders are consistently mapped from B2C Commerce, configure the delivery methods in your org that correspond to the shipping methods in your storefront.
3. **[Webstores for Order on Behalf Of (Optional, B2C OOBO Only)](https://help.salesforce.com/s/articleView?id=commerce.om_webstores_for_oobo_b2c.htm&release=264.0.0&type=5)**  
    To create orders that aren’t already being pulled in from a storefront through integration, create a webstore. If you’re using B2B Commerce or D2C Commerce, your webstores are already configured.
4. **[Activate the Order on Behalf Of Flow Template](https://help.salesforce.com/s/articleView?id=commerce.om_activate_oobo_flow.htm&release=264.0.0&type=5)**  
    The Order on Behalf Of flow lets a customer service representative use OOBO or Order Entry to create an order on behalf of a customer. To use the flow, copy and activate the flow template, and then customize the flow as needed.
5. **[Add the Order on Behalf Of Flow to an Object Page](https://help.salesforce.com/s/articleView?id=commerce.om_add_oobo_flow_object_page_oobo.htm&release=264.0.0&type=5)**  
    Give users easy access to the Order on Behalf Of flow by adding it to the Actions & Recommendations component on a Lightning page for an object. Because all orders are associated with an account, add the flow to the Actions and Recommendations component on the account page.
6. **[Add Country and State Picklists](https://help.salesforce.com/s/articleView?id=commerce.om_add_country_state_picklists_oobo.htm&release=264.0.0&type=5)**  
    To let customer service representatives (CSR) select state and country codes for an address from a dropdown menu, enable state and country picklists. If you don’t enable picklists, the CSR must enter the state and country code into the address, which can introduce errors.
7. **[Connect B2C Commerce and Salesforce](https://help.salesforce.com/s/articleView?id=commerce.om_connect_b2c_and_salesforce_oobo.htm&release=264.0.0&type=5)**  
    To get product and pricing data from B2C Commerce, set up a connection between B2C Commerce and your Salesforce org.
8. **[Add a Web Store Inventory Source for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_webstore_inventory_source_oobo.htm&release=264.0.0&type=5)**  
    To use reservations when placing an order on behalf of a shopper, add a web store inventory source. Reservations help reduce out-of-stock errors by holding a product as soon as it’s placed in a cart.
9. **[Payments for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_payments_oobo.htm&release=264.0.0&type=5)**  
    Processing payments is an integral part of the Order on Behalf Of process. Whether you’re using Order Entry or OOBO with Order Management, you need a payment service. You can find payment activity in the order payment summary for each order.

#### See Also

- [Order on Behalf Of Overview](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_overview_oobo.htm&release=264.0.0&type=5 "Use Order on Behalf Of (OOBO) or Order Entry to let customer service representatives (CSRs) place orders directly on behalf of a customer. This feature works with Order Management, B2B Commerce, D2C Commerce, and B2C Commerce.")
- [View Your Store’s Buyer Groups and Entitlement Policies](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups_b2c.htm&type=5&language=en_US)
- [Video: Order on Behalf Of Setup](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2)