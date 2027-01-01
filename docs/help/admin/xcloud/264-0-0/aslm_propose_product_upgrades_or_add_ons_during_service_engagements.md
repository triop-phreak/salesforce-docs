---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16016258939f19798bf7b098523c1c599703feaa7f6189aa6d7bcc83adfdd63a
title: Propose Product Upgrades or Add-ons During Service Engagements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_propose_product_upgrades_or_add_ons_during_service_engagements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_propose_product_upgrades_or_add_ons_during_service_engagements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60f39f43785c8c9a0a393e11e3a3e7246742cff48dd351999762fd28f197cc08
description: Enable field technicians and service reps to capitalize on on-site sales opportunities by providing a streamlined flow for proposing product Upgrades (replacements or betterment) or Add-ons (supplements) for specific assets.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Propose Product Upgrades or Add-ons During Service Engagements

Enable field technicians and service reps to capitalize on on-site sales opportunities by providing a streamlined flow for proposing product Upgrades (replacements or betterment) or Add-ons (supplements) for specific assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, and Manufacturing Cloud, with Agentforce enabled. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

The agent uses these agent actions and the Upsell and Cross-sell topic to facilitate the upgrade process.

- GetUpgradeProducts action - for upgrades
- GetAddOnProducts action - for add-ons

Example Scenario: A field technician is on-site repairing an older residential gateway (router). The customer complains about bandwidth issues when the whole family is streaming. The technician identifies an opportunity to upsell the customer to a higher-tier fiber package which requires a hardware upgrade.

An upsell can be an upgrade (replacements/betterment) for an existing asset or it could be a proposal of additional optional products (add-ons) for an asset the customer currently owns. Field technicians and service reps can follow this upsell workflow for upgrade and add-on recommendations.

1. Navigate to the specific asset context.
    
    - Mobile users: Locate the service appointment associated with the account and the specific asset.
    - Desktop users: Go to the **Account**, navigate to the specific asset, and open the **Asset** record.
2. Launch the agent on the specific asset record or the associated service appointment screen.
3. Type the intent for the upsell.
4. Select the relevant price book.
5. If the initial request is vague or lacks terms similar to upgrade or add-on, clarify your preference when prompted.
    
    - Use upgrade to see better or replacement product options for the current asset.
    - Use add-on to see optional or supplementary products for the current asset.
6. View the relevant upgrade or add-on product options based on your selection.
    
    The details include:
    
    - Product name
    - Description
    - Price
    - Highlights - For upgrades, highlights focus on how the option is better. For add-ons, highlights focus on enhancement.
7. (Optional) Request for comparison among the suggested options, ask for more options by specifying additional preferences, or ask for suggesting the best option for the customer.
8. Select the suitable options.
    
    You can select only one option for upgrade, and multiple options for add-ons.
9. If the agent prompts for discounts, follow the flow. If the agent doesn’t prompt, explicitly instruct the agent to apply a specific discount.
10. Confirm to create quotes for your selected option.
    
    The agent creates the quote, presents details of the quote for review, and prompts to proceed with the quote approval.
11. Review the quote with the customer and submit the customer’s approval.
    
    Once submitted, the quote status changes to **Approved**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note If you’ve set up Revenue Quote Management for this feature, return to the flow to select more add-ons as required for the Upsell Add-on use case only.