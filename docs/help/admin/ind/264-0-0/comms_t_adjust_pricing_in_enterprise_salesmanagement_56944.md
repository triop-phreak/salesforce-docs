---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea3a7e8110a4afcbd930b9f34dcd042d8bd6453f46bf0ac245ea07fbf062661e
title: Adjust Pricing in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_adjust_pricing_in_enterprise_salesmanagement_56944.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_adjust_pricing_in_enterprise_salesmanagement_56944.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf0a6927acb408733c980314f5af02c32015713f4a19e59714d0b32dfe2d4e05
description: Enterprise Sales Management product model offerings include detailed pricing adjustments and promotions built using Enterprise Product Catalog (EPC) and Industries CPQ pricing definitions.
products:
  - Communications
release: "264"
---
# Adjust Pricing in Enterprise Sales Management (Managed Package)

Enterprise Sales Management product model offerings include detailed pricing adjustments and promotions built using Enterprise Product Catalog (EPC) and Industries CPQ pricing definitions.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

You can adjust pricing of the products in these ways:

- **[Make an Inline Pricing Adjustment](https://help.salesforce.com/s/articleView?id=ind.comms_t_adjust_pricing_in_enterprise_salesmanagement_56944.htm&release=264.0.0&type=5)**  
    You can adjust pricing by making inline changes to the price while configuring a product in the configuration cart.
- **[Manually Adjust a Price](https://help.salesforce.com/s/articleView?id=ind.comms_t_adjust_pricing_in_enterprise_salesmanagement_56944.htm&release=264.0.0&type=5)**  
    You can manually adjust pricing while configuring a product in the configuration cart.

## Make an Inline Pricing Adjustment

You can adjust pricing by making inline changes to the price while configuring a product in the configuration cart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To make inline pricing adjustments:

1. From your enterprise quote page or enterprise order page, select the product you want to adjust the price for.
2. On the Configuration Cart page, click the **One Time** or **Monthly** field and enter the required price. When you click outside the field, your updates are saved.
    
    ![The Configuration Cart displays the One Time field for price adjustment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_inline_price_edit_step2.png)

## Manually Adjust a Price

You can manually adjust pricing while configuring a product in the configuration cart.

To manually adjust the price:

1. From your enterprise quote page or enterprise order page, select the product you want to adjust the price for.
2. On the Configuration Cart page, locate the overflow menu and select **Adjust Price**.
    
    ![The Configuration Cart page shows the Adjust Price option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_manual_adjust_price_step2.png)
    
    The Adjust Price dialog box displays the **One Time** tab by default. Select the **Monthly** tab if you need to adjust monthly recurring prices.
3. Choose how you want to make the adjustment. The available adjustment methods are Percentage, Absolute Amount, and Adjustment Code. Pick one from the Adjust By dropdown menu.
    
    To adjust price by an absolute amount, type a minus sign before the pricing adjustment value in the Discount Value textbox. If you’re giving a percentage discount, type a minus sign before the percentage value. For example, for 50% off, enter "-50". For $20 off, enter "-20".
4. Click **Add**.
    
    ![The Price Waterfall section displays the net price calculation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_manual_adjust_price_step3.png)
    
    You can apply multiple pricing adjustments. The Price Waterfall section of the Pricing dialog box shows how the net price was calculated after applying other discounts to the line item's base price. Other discounts include any volume discount percentage or any pricing overrides made by applying inline pricing adjustments.
5. When you're done entering pricing adjustments, click **Done**.