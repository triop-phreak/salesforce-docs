---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb19a8d60517373e49a75f0ca1bcd17dac7f80e93e2c4e1405d87ff830128d13
title: Edit Discounts in Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_edit_discounts_in_industries_cpq_cart_203632.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_edit_discounts_in_industries_cpq_cart_203632.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71c7e2f4c1f61a2d2a7f71fc0fdec8c0fd74ebe011696c896af72b561521187a
description: You can edit a discount irrespective of how it was added to the Industries CPQ Cart. You can do so by either clicking the pencil icon after the discount is in the cart and before it is activated or by using the "New Custom Discount" button. You can edit specific fields such as the discount percentage, the time plan of recurring discounts, and the duration of discounts.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Edit Discounts in Industries CPQ Cart

You can edit a discount irrespective of how it was added to the Industries CPQ Cart. You can do so by either clicking the pencil icon after the discount is in the cart and before it is activated or by using the "New Custom Discount" button. You can edit specific fields such as the discount percentage, the time plan of recurring discounts, and the duration of discounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Editing a discount is distinct from creating custom discounts. See [Define Custom Discounts in Industries CPQ Cart](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_custom_discounts_in_industries_cpq_cart_203664.htm&release=264.0.0&type=5 "You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).").

- You cannot edit an order-based discount after it has been activated.
- You can edit an account-based discount in any new cart. See [Create an Account-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_account_based_discount_203518.htm&release=264.0.0&type=5 "Account-based discounts apply to all employees of a company who use a specific plan or service.").
- You can edit contract-based discounts using the Amend Frame Agreement option. See [Create a Contract-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_contract_based_discount_203552.htm&release=264.0.0&type=5 "A contract-based discount applies the discount against a contract. You can use frame agreements to set up product level, category level, and account level discounts and use them to drive pricing of future sales. By using frame agreements, you can avoid the need for individual contracts for each new deal because terms are pre-negotiated by the frame agreement. You must create a frame agreement and activate the contract for the contract-based discount to be activated.").

To edit a discount:

1. Go to the Cart by opening the order record detail page and clicking CPQ.
2. Select a price list.
3. Click the Discounts tab on the right pane in the Cart.
    
    You will see a list of discounts.
4. Click the pencil icon to edit the discount.
5. Make your changes and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You cannot edit a discount that has been activated in the same cart where you created or modified it. See [Activating and Deactivating Discounts](https://help.salesforce.com/s/articleView?id=ind.comms_t_activating_and_deactivating_discounts_203972.htm&release=264.0.0&type=5 "You can activate discounts in Industries CPQ Cart. You can deactivate an account-based discount in Vlocity Cart or a contract-based discount by clicking Amend for the contract record in the Aloha interface.").