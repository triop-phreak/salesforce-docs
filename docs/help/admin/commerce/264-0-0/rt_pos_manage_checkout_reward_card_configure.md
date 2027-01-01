---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb96b613af8bb032e58abe16c91dfa865d95fd57f3a78627a50883e01b222d2
title: Configure Reward Card Support in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_manage_checkout_reward_card_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_manage_checkout_reward_card_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20202ae5140db18b6d8cc2f5e04fbbb92614e6639dc964ec61ec7765a42a2346
description: The POS app provides an option to purchase reward cards and redeem them as tender when placing an order. Configure reward card support in CMS setup.
products:
  - Commerce
release: "264"
---
# Configure Reward Card Support in POS

The POS app provides an option to purchase reward cards and redeem them as tender when placing an order. Configure reward card support in CMS setup.

- Version 5.7.2 or higher is required for this feature.
- This feature requires integration with your Reward Card Provider using Point of Sale APIs.
- The purchase flow can be added to the POS app by adding the following deep link:
    - **Deeplink** | **Products** | **Purchase Reward Card**.
- Merchants should have the [multi-tender feature](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app.") enabled to redeem a reward card as a tender for an order.
- Reward cards can be added as tender in the multi-tender flow by going to:
    - **CMS** | **Store Management** | **Store Settings**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Support"><caption>Support</caption> <colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Offline Capability</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">iPad UX</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">iPhone UX</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

1. Go to **CMS** | **Store Management** | **Store Settings** | **Payment** | **Advanced**.
2. Go to Supported Tenders and see if it’s already configured.
3. Enter RewardCard in the field if it isn’t already.
    
    ![Supported tenders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_checkout_supported_tenders.png)
4. Save your changes.