---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60a89de01fb6d23a7ccef894d44e1efffeef420924e6d524a597f1aa370dd9c2
title: Creating a Frame Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_frame_agreement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_frame_agreement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de5bf6989843432ad901dd6e82b001dadcd5ec1d171d189558bc2eb43a1b31f
description: Frame agreements give you the ability to set up the pricing terms and general terms for future sales. However, unlike a sales contract, this frame agreement does not necessarily mean a customer is promising to buy products but is interested in locking down prices and terms for orders that may be placed in the future.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Frame Agreement

Frame agreements give you the ability to set up the pricing terms and general terms for future sales. However, unlike a sales contract, this frame agreement does not necessarily mean a customer is promising to buy products but is interested in locking down prices and terms for orders that may be placed in the future.

Frame agreements currently support setting up of product-level, product-category-level, and account-level discounts as their pricing terms.

You create frame agreements from quotes, opportunities, or orders, and then frame agreements go through the stages of the contract lifecycle until reaching a status of Active. When Active, the terms automatically apply to all quotes and orders for that account for the duration of the frame agreement.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Example

Acme sells its communication products to its B2B customers. Starbucks negotiates a frame agreement with Acme for a 10% discount on all accessories that Starbucks buys over the three years (January 1, 2019 to December 21, 2021). Acme creates a contract as a frame agreement for Starbucks as the account for the duration of three years. A new sales quote is created on January 15, 2019 for Starbucks and a headphone accessory is added. The price is automatically discounted by 10% because of the active frame agreement. If products other than accessories are added, those products receive the regular price because they are not part of the frame agreement.

1. Create a quote, opportunity, or order and add contract-based discounts to it.
    
    To create pricing discounts for frame agreements, see [Create a Contract-Based Discount](https://help.salesforce.com/s/articleview?id=ind.comms_t_create_a_contract_based_discount_203552.htm&type=5).
2. Negotiate the pricing discounts with your customer, and obtain internal approvals if necessary.
3. From Vlocity Cart for that quote, opportunity, or order, click **Create Frame Agreement**.
    
    This creates a new contract record and move over the negotiated discounts to the contract record.
    
    ![The Create Frame Agreement button in Vlocity Cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/createframeagreement.png)
4. When Vlocity returns you to the Contract Detail page, you can see the **Is Frame Contract** checkbox is selected.
    
    ![The Is Frame Contract checkbox on the Contract Detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/createframeagreementstep2revise.png)
5. Define the Contract Start Date. Otherwise, you will not see the effective start dates and end dates for the discounts and the discounts will not apply.
    1. Click **Edit** on the Contract Detail page.
    2. In the Contract Start Date field, enter a start date that you want the discounts to take effect.
    3. Optional: Enter the Contract Term in months.
    4. Click **Save**.
6. Scroll down the page to the Contract Documents section, and click **Manage Contract Terms**.
    
    ![The Manage Contract Terms​ button in the Document Detail section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/createframeagreement3.png)
7. Click **Discounts** to see the pricing terms with the effective start and end dates.
    
    ![The Discounts tab with start and end dates highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/createframeagreement4.png)
8. Optional: Click **General Terms** to add other general terms to the frame agreement.
    
    For more details about General Terms, see [Creating General Terms](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_general_terms.htm&release=264.0.0&type=5 "For sales contracts or frame agreements, contract administrators can define General Terms. General Terms are non-pricing terms, such as payment period, termination notice period, warranty duration, and so on."). You can search for general terms if you know the names.
    
    ![The General Terms tab on the Contract Terms page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/frameagreementcontracttermsgeneraladdexisting.png)
9. Optional: Click **Add Existing Terms** if you want to add other general terms available from the Terms Library.
    
    ![The Add Contract Terms page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/frameagreementscontracttermsgeneraladd.png)
10. Select the terms to add, and click **Add Terms**.
    
    Vlocity adds the terms to the list of General Terms for this frame agreement.
11. Click **Go Back to Contract** to view the Contract Detail page again.
12. Click **Generate**.
13. Select the document template you want to use and generate the contract.
14. Click **Check In**.
15. If applicable, go through the state model (submitting it for approval, sharing or sending it for review, sending for e-signature, signing).
16. Click **Activate Frame Agreement** to set the status to active.