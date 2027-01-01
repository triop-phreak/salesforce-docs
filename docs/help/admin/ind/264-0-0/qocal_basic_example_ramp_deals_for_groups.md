---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce6a08fd5813b13e7b812bca467079fb6a8497e62f24372c66ef629a7750035e
title: Basic Example of Ramp Deals for Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_basic_example_ramp_deals_for_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_basic_example_ramp_deals_for_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e88c1bc450c0cfd5f34bef32f7e3404cd23a23a73681881997d5f1fd9946bb3
description: See how sales reps can structure a simple, multiyear deal with phased rollouts, segment-specific pricing, and consolidated assets.
products:
  - Revenue Cloud
release: "264"
---
# Basic Example of Ramp Deals for Groups

See how sales reps can structure a simple, multiyear deal with phased rollouts, segment-specific pricing, and consolidated assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

First, create a ramp deal to deploy products and services incrementally. Then, we apply segment-specific adjustments by applying discounts and price uplifts. Finally, we see how Transaction Management tracks consolidated assets for simplified management.

## Introduction

Alex, a sales rep from SmartBytes, is negotiating a 3-year deal with Susan from Acme, a fast-growing client. Acme wants a solution that can scale with their business, starting with a main set of products that increase over time.

Alex knows that the Salesforce admin at SmartBytes set up the [Ramp Deals for Groups in Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_ramp_deals_for_groups.htm&release=264.0.0&type=5 "Complete these essential setup steps before configuring your highly recommended group-based ramp deals.") feature, which perfectly meets his requirements.

## Create a Ramp Deal for Multiple Products

Alex creates a quote with the products required for the first year, and converts it into a group ramp segment.

1. [Create a quote](https://help.salesforce.com/s/articleView?id=ind.qocal_create_quotes.htm&&language=en_US).
2. [Add the necessary products, and enter the quantity](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_quotes.htm&language=en_US).
    
    - Laptop with the One Time product selling model: 500
    - Digital Education Solution with the Term-Defined product selling model: 1000
    - Cloud Storage Pro with the Term-Defined product selling model: 1000
    
    ![The Quote page, containing a group that has the three products in it](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_1_new_deal.png)
3. Click **Add Group**, and then click **Save**.
    
    A group is created. Transaction Management automatically moves all the products into the group.
4. Click the group name to open the side panel.
5. Set the start and end dates for the first year.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If the segment type is Yearly, set the segment duration to 365 days.
6. For segment type, select **Yearly**.
7. Turn on **Is Ramped**.
    
    ![The Quote page, showing the side panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_2_side_panel.png)
8. Save the changes.

After Alex enters the dates for the group and turns on the Is Ramped setting, Transaction Management:

- Creates a group ramp schedule and converts the group into the first ramp segment
- Applies the group's dates to all the lines in the quote
- Populates ramp and segment identifiers for all rampable products, including child products

In this example, Cloud Storage Pro, Digital Education Solution, and child products of Digital Education Solution are rampable products. So, Transaction Management populates ramp and segment identifiers for these products.

Because the product Laptop has a One Time product selling model, it’s not a rampable product. So, Transaction Management doesn’t populate ramp and segment identifiers for it.

![The Quote page, showing ramp and segment identifiers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_3_identifiers.png)

## Add Segments for Multiple Terms

For the second year, Susan wants the same number of laptops but twice the number of licenses. For the third year, Susan doesn’t want any laptops but wants to retain the same number of licenses as the second year.

Alex clones the segments to create segments and copy lines to the new segments.

1. To create a segment for the second year, click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) corresponding to the group, and then select **Clone Segment**.
    
    The Specify lines to clone window opens.
2. Select **All Line Items**, and then click **Clone**.
    
    ![The Specify lines to clone window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_5_clone_options.png)
    
    Transaction Management copies all the lines, including the non-ramped laptop line. Transaction Management also automatically increments and assigns dates to the new segment and the lines in it.
3. In the Quantity column for Digital Education Solution and Cloud Storage Pro, enter 2000.
4. To create a segment for the third year, click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) corresponding to the second group, and then select **Clone Segment**.
5. Select **Only Ramped Line Items**, and then click **Clone**.
    
    Transaction Management creates another ramp segment and copies only the ramped products to the newly created segment. Because laptops have the One Time product selling model, they’re not copied to the new segment.
    
    ![The Quote page, showing the new segments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_6_new_segments.png)
6. To make it easier to read the group names, click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) corresponding to any group, and then select **Edit Ramp Schedule**.
7. Update the segment names, and then save the changes.
    
    If needed, change the start and end dates of the segments too.

## Apply Discounts and Price Uplifts

Alex and Susan agree to a 5% discount in year one, then 5% and 10% price increases in years two and three. Susan also wants a quick snapshot of the pricing for Digital Education Solution before confirming their decisions.

Here’s how Alex applies the negotiated discount and price uplifts.

1. To apply for discounts all the lines for the first year, in the Adjustment Type column of the Year 1 group, select **Discount** as the type and then enter 5 as the value.
2. To apply price uplifts for the second and third year, in the Unit Price Uplift column of each line, enter the uplift percent values.
3. To view the price calculation, hover over values in the Net Unit Price column.
    
    The price waterfall shows how the price was calculated, including the applied uplift.
    
    ![The Quote page, showing the price waterfall for the Digital Education Solution line](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_8_price_waterfall.png)
4. To view the snapshot of the Digital Education Solution product, click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) corresponding to any line of the product and then select **View Ramp Details**.
    
    The View Ramp Details window shows details of the product, including segments, quantity, prices, discounts, and uplifts.
    
    ![The View Ramp Details window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_9_ramp_details.png)

After these steps, Alex shares a single quote that clearly outlines the 3-year commitment, including changes in quantity, discounts, and pricing over time. She shares the quote with Susan, who reviews the quote and confirms the order. Alex [creates an order from the quote](https://help.salesforce.com/s/articleView?id=ind.qocal_create_orders_from_a_quote.htm&language=en_US), and then [activates the order](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_orders.htm&language=en_US).

## View Consolidated Assets

Alex takes a quick look at the assets to get an overview of the deal.

1. From the App Launcher, find and select **Account**.
2. In the All Accounts list view, click **Acme**.
    
    For ramped products, Digital Education Solution and Cloud Storage Pro, Transaction Management creates only one consolidated asset for all the lines. This consolidation makes it easy to track and manage assets. For the non-ramped product, Laptop, Transaction Management creates a separate asset for each line.
    
    ![The Account page, showing managed assets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_10_assets.png)
3. Click ![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/show_more_actions.jpg) corresponding to Digital Education Solution, and then select **View**.
    
    The Asset Action related list shows one asset action for the initial sale. The Asset State Period related list shows three asset state period records, one for each segment.
    
    ![The Related tab of the Digital Education Solution asset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_11_asps.png)
4. Click the **Dashboard** tab.
    
    The Dashboard shows how quantity and monthly recurring revenue change over time.
    
    ![The Dashboard tab of the Digital Education Solution asset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_ramp_12_dashboard.png)