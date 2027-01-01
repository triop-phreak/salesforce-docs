---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ec29926bd9b86d1f029bb073bee5306b221523b21a115cd61ad0cf99b22cbbf
title: Install and Run Extended Pricing Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/install_and_run_extended_pricing_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.install_and_run_extended_pricing_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a56c1d3e74b23610e80a1275630d4dabe63a6dbbb8977f8632a19d2d650d71e0
description: "Use the Extended Pricing Plans where your cart size is large, for instance, bulk replace, bulk change, or multisite use cases. The default pricing plan prices the whole cart at once. With ‌extended pricing plans, you can price specific line items. Extended pricing plans consist of two distinct plans: one for line item–level pricing and another for parent object–level pricing."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Install and Run Extended Pricing Plans

Use the Extended Pricing Plans where your cart size is large, for instance, bulk replace, bulk change, or multisite use cases. The default pricing plan prices the whole cart at once. With ‌extended pricing plans, you can price specific line items. Extended pricing plans consist of two distinct plans: one for line item–level pricing and another for parent object–level pricing.

## Install Extended Pricing Plans

You can install extended pricing plans from the App Launcher.

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. Click **EPC Jobs**.
3. Find Install Extended Plan Data and click **Install**.![Install Extended Pricing Plan Data on the Vlocity CMT Administration page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/vlct_cmt_admin.png)
    
    This action installs the DP\_CPQ\_ExtendedPricingPlanData datapack, which sets up the pricing plans. These pricing plans are called from the Integration Procedures.

## Run the Extended Pricing Plans

Run the appropriate extended pricing plan out of these two based on your requirements.

- For all processes that require pricing for specific line items, run the Line Item Pricing Plan (LINE\_ITEM\_PRICING\_PLAN).
- To get the pricing for parent records after calculating the line item prices, run the Cart Rollup Pricing Plan (CART\_ROLLUP\_PRICING\_PLAN).