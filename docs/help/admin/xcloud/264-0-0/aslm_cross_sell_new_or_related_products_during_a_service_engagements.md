---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c7a612fc8b5cf32cb6b3876d06afea84243757ef7c33386bfc8b5f29904bdb
title: Cross-sell New or Related Products During Service Engagements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_cross_sell_new_or_related_products_during_a_service_engagements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_cross_sell_new_or_related_products_during_a_service_engagements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21eaa2c617f1a7905f444f76a8f6efc6972c421913d435359ea501f2417587d4
description: Assist field technicians and service reps to drive revenue through cross-selling, suggesting new products based on the customer account profile rather than a specific existing asset.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Cross-sell New or Related Products During Service Engagements

Assist field technicians and service reps to drive revenue through cross-selling, suggesting new products based on the customer account profile rather than a specific existing asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, and Manufacturing Cloud, with Agentforce enabled. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

The agent uses the GetCrossSellProducts action and the Upsell and Cross-sell topic to facilitate this process.

Example Scenario: A Field Technician has finished installing a broadband line. While testing the connection, she notices the customer has a generic, third-party home security camera. She decides to cross-sell the company’s integrated Smart Home Security solution.

Field technicians and service reps can follow this cross-sell workflow to suggest new, related products to the customer based on their overall account, not necessarily tied to a single existing asset.

1. Navigate to the account context.
    
    - Mobile users: Open the service appointment associated with the account.
    - Desktop users: Go to the particular **Account** page.
2. Launch the agent from the account or appointment screen and type the intent for cross-sell.
3. When prompted by the system, provide the required information in the following sequence:
    
    - Product
    - Product Category
    - Price Book
4. View the appropriate new product options displayed by the agent.
    
    The details include:
    
    - Product Name
    - Description
    - Price
    - Highlights, which shows key features and benefits of the suggested product
5. (Optional) Request for comparison among the suggested options, ask for more options by specifying additional preferences, or ask for suggesting the best option for the customer.
6. Select the suitable options.
    
    You can select multiple cross-sell options.
7. Address prompts regarding discounts.
    
    The agent prompts for discounts and then asks for confirmation to create quotes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note If the agent doesn’t prompt for discounts, you can insist on applying a specific discount and follow the flow.
8. Confirm to create quotes for your selected option.
    
    The agent creates the quote, returns details of the quote, and prompts to proceed with the quote approval.
9. Review the quote with the customer and submit the customer’s approval.
    
    Once submitted, the quote status changes to **Approved**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note If you’ve set up Revenue Quote Management for this feature, return to the flow to add any additional cross-sell items to the quote.