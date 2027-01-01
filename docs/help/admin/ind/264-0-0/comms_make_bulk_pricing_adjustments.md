---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a2e74847f3fe6b0a3fc7d553e807afc940080ba68a7b52c534f1e8675af3654
title: Make Bulk Pricing Adjustment (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_make_bulk_pricing_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_make_bulk_pricing_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a6a48ddba866b52eec1c661e4b1f5704629a05270a77161032b4c9bd5963104
description: Adjust pricing for multiple products on the summary tab of your enterprise quote page or enterprise order page.
products:
  - Communications
release: "264"
---
# Make Bulk Pricing Adjustment (Managed Package)

Adjust pricing for multiple products on the summary tab of your enterprise quote page or enterprise order page.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To make bulk pricing adjustment:

1. On the Summary tab of your enterprise quote page or enterprise order page, select the products you want to bulk update the prices for.
2. Click **Bulk Adjust Price** in the overflow menu.
    
    ![The Summary tab displays the Bulk Adjust Price option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_bulk_price_adjust_step2.png)
    
    The Bulk Adjust Price dialog box shows the **One Time** tab by default. To adjust monthly recurring prices for the selected products, select the **Monthly** tab.
3. Choose one price adjustment method from the Adjust By dropdown menu.
    
    The available price adjustment methods are Percentage, Absolute Amount, and Adjustment Code.
4. To adjust price by an absolute amount, type a minus sign before the pricing adjustment value in the Discount Value textbox. If you’re giving a percentage discount, type a minus sign before the percentage value. For example, for 50% off, enter "-50". For $20 off, enter "-20".
5. Click **Add**.
    
    You can apply multiple pricing adjustments.
6. To adjust prices for the child items associated with the root product, select **Add Adjustments to the child items of the parent child product line items**.
    
    ![The Bulk Adjust Price page shows the price adjustment option for child items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_bulk_price_adjust_childitem_step6.png)
7. When you're done entering pricing adjustments, click **Done**.
    
    Price adjustments are only applied if all selected products have one-time or recurring pricing charges set up. If a product is missing a pricing charge, the price adjustment for that product won't be applied.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Price change is an asynchronous process. We'll send you a notification when the process finishes.