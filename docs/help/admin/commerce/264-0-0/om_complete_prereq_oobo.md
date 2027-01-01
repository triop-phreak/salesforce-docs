---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1769c38ba2dbeb0e1d065d1b53fbc8f79e84aa20697d8b9b0a2921df06cefc8b
title: Set Up Prerequisites for Order on Behalf Of
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_complete_prereq_oobo.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_complete_prereq_oobo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 751fca8d73b5f1a5194cb5d1170a3c273bd3e7dd3d0f40d127786a4e242de71c
description: There are a few prerequisites necessary before you can set up Order on Behalf Of for your org.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Set Up Prerequisites for Order on Behalf Of

There are a few prerequisites necessary before you can set up Order on Behalf Of for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

See all steps in [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.").

1. Set up an inventory source to enable reservations. Reservations reduce out of stock errors by placing a reservation on a product in a cart.
2. Configure user permissions. Users need either the System Administrator profile or the Identity User profile. You can use a provided permission set as is or clone and customize it.
    
    1. Go to Setup.
    2. In the Quick Find box, find and select **Permission Sets**.
    3. Select a permission set.
    
     
    | Permission Set | Description |
    | --- | --- |
    | Order on Behalf Of Agent Permission Set | Lets a user create an order for a customer using Order Entry. |
    | Order on Behalf Of Manager Permission Set | Lets a user configure Order Entry and create an order for a customer using Order Entry. |
    | Order Management Agent | Lets a user create an order for a customer using OOBO. |
    | Order Management Operations Manager | Lets a user configure OOBO and create an order for a customer using OOBO. |
3. Enable Optional Price Books. If you ran the Commerce Setup Assistant, this is already done. Otherwise, see the Order Management section of the [Commerce Setup](https://help.salesforce.com/s/articleView?id=commerce.comm_csa_automations_features.htm&language=en_US).

Next step: [Configure a Delivery Method for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_delivery_methods_oobo.htm&release=264.0.0&type=5 "To ensure that orders are consistently mapped from B2C Commerce, configure the delivery methods in your org that correspond to the shipping methods in your storefront.")

#### See Also

- [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.")
- [Video: Order on Behalf Of Setup](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2)