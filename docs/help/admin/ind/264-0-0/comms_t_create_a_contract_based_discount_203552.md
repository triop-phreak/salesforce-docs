---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9eb9ff1049a4a7a41760630af6b684ac39c8bccf99a760ad95151c32fb758e7
title: Create a Contract-Based Discount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_a_contract_based_discount_203552.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_contract_based_discount_203552.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c71151fa16f99f3158623ea442820b6d899eaa411649cc6871405f8dfc635adc
description: A contract-based discount applies the discount against a contract. You can use frame agreements to set up product level, category level, and account level discounts and use them to drive pricing of future sales. By using frame agreements, you can avoid the need for individual contracts for each new deal because terms are pre-negotiated by the frame agreement. You must create a frame agreement and activate the contract for the contract-based discount to be activated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Contract-Based Discount

A contract-based discount applies the discount against a contract. You can use frame agreements to set up product level, category level, and account level discounts and use them to drive pricing of future sales. By using frame agreements, you can avoid the need for individual contracts for each new deal because terms are pre-negotiated by the frame agreement. You must create a frame agreement and activate the contract for the contract-based discount to be activated.

For more information, see Creating Frame Agreements.

- If a contract-based discount has not been activated, you can edit it in the cart where you created or edited the discount. When a contract-based discount is activated, it means that the contract has been activated. If the contract has not been activated, you see the following error message in the Industries CPQ Cart.
    
    ![Error message in the Industries CPQ Cart if the contract has not been activated,](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/contract_not_activated.png)
- You can edit a contract-based discount that has been activated only through a Contract Amendment process. See Amend a Discount in a Contract.

1. From the App Launcher, search for "Vlocity Product Console" using the quick search box.
2. In the Product Console, follow the steps listed in [Defining a New DiscountDefine a New Discount in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_a_new_discount_in_the_product_console_203224.htm&release=264.0.0&type=5 "To use Discounts, you must run the Create Default Time Policy job at least once. This is required to define recurring adjustments for contextual discounts. There are validations that check for the existence of the Time Policy created by the job and errors occur if something is required.") to create a contract-based discount.
3. Select Contract for Discount Type.
4. Click **Save**.
5. Follow the steps listed in Creating Frame Agreements and activate the contract.
    
    See Creating a Frame Agreement.

## Amend a Discount in a Contract

To edit a contract-based discount that is activated, you must amend a discount in a contract.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Amend a frame agreement with an updated discount.

As an account executive, you negotiate and establish a 5% discount on all accessories for employees of company ABC who have purchased iPhone products. The 5% discount is part of the agreed-upon frame agreement. When any new employee joins ABC, the 5% discount is applied automatically when they add any iPhone accessories to the cart. However, you decide that you want to amend the contract-based discount to 10%. You can amend the existing contract or frame agreement.

1. Search for and open an existing contract that is activated to update the discount.
2. Click **Amend Frame Agreement**.
    
    You will see version 1 of the contract agreement.
    
    ![Version 1 of a contract agreement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/amend_frame_agreement.png)
3. Click **CPQ** to go to the Industries CPQ Cart.
4. Click the pencil icon to edit the discount in the Cart.
5. Make your changes to the discount and click **Save**.
6. Click the drop-down arrow next to the Edit button and select **Create Frame Amendment**.
    
    ![The ​Create Frame Amendment​​ menu item in the cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/create_frame_amendment.png)
7. In the Contract Details page, edit the contract start date.
8. Click **Submit for Approval**.
9. Click **Activate Frame Agreement** to activate the contract with the updated discount.
    
    This deactivates the prior version of the contract and makes the current version the active one.
    
    ![The contract page with the ​Activate Frame Agreement​​ button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/activate_frame_agreement.png)
10. To view the changes in the contract, click **Manage Contract Terms.** and clock the Discounts tab.