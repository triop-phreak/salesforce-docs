---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aef47fb0c42e86c7fac052dac173a04379ac97b2629eb8a7de97dbcb09f9c920
title: To Amend Frame Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_to_amend_frame_agreements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_to_amend_frame_agreements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b742d4322982dc2b0681e2c9b8de2ac4d3996c99e9fd45c77a5140bbd5976413
description: If you want to make changes to an existing frame agreement with an Active status, you can easily amend it. When you amend a Frame Agreement, the system does not automatically copy General Terms from the original contract to the amended contract. It also doesn’t apply standard terms defined by the contract type. This is expected behavior. The amendment flow carries forward only pricing and quote-related data. If needed, you must manually add or update General Terms in the amended contract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# To Amend Frame Agreements

If you want to make changes to an existing frame agreement with an Active status, you can easily amend it. When you amend a Frame Agreement, the system does not automatically copy General Terms from the original contract to the amended contract. It also doesn’t apply standard terms defined by the contract type. This is expected behavior. The amendment flow carries forward only pricing and quote-related data. If needed, you must manually add or update General Terms in the amended contract.

1. Open the frame agreement you want to amend.
2. Click **Amend Frame Agreement**. CLM creates a new quote, opportunity, or order.
3. From the new quote, opportunity, or order, go to Vlocity Cart in CPQ.
4. Add discounts, remove discounts, change the effective discount dates, or change any other details for discounts to Vlocity Cart for this frame agreement.
    
    ![Vlocity cart for frame agreements.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/frameagreementsdiscountcart.png)
5. (Optional) Click **New Custom Discount** if you want to create a new discount for this frame agreement.
    1. Enter the discount name.
    2. Optional: Enter a description of the discount.
    3. Define the one-time charges or recurring charges of the discount.
    4. For the Allocation field, select **Contract**.
    5. Define the active period in months.
    6. (Optional) Enter an end date for this discount.
    7. Choose whether to apply the discount to certain items by using a filter, or whether to apply the discount to all items in the cart.
    8. Click **Save**.
        
        ![Create custom discounts page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/frameagreementcreatecustomdiscount.png)
6. (Optional) If you have internal approval processes for discounts, complete those steps.
7. Click **Create Frame Amendment**, which returns you to the Contract Detail page with a new contract associated with the new quote, opportunity, or order you previously created.
    
    ![Create frame amendment option from the dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/frameagreementvlocitycartcreateframeamendment.png)
8. In the Contract Document section, click **Manage Contract Terms**.
9. Click **Discounts**, and confirm that the modified discounts are displayed.
10. Click **Go Back to Contract**.
11. Click **Edit** in the Contract Detail section.
12. In the Contract Start Date field, enter a start date that you want the discounts to take effect.
13. (Optional) Enter the Contract Term in months.
    
    ![Contract terms in months.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contractstartdate.png)
14. Click **Save**.
15. Click **Manage Contract Terms**.
16. Click **Discounts**, and confirm that the discounts have the Effective Start Date and Effective End Date that you expect.
    
    ![Contract terms discounts details page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contracttermsdiscountdates.png)
17. Click **Go Back To Contract**.
18. View the amendment on the master Contract Detail page. You can scroll down to the Amendment Contracts related list.
    
    ![Amendment details on the master Contract detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/frameamendmentslisted.png)