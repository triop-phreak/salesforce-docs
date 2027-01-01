---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39e6b51bc46d173b156a5ef57d48deb2a0767f9b43af6668563a85ee6bebc479
title: Use the Revenue Cloud Subscription Selling Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revgo_use_the_rev_mgmt_subscription_selling_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revgo_use_the_rev_mgmt_subscription_selling_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 489dc941b53f7a2d72bac7922594c94978c67bae53f3b64e9ef31e2fcbda4fd4
description: Install a reference configuration and sample data from Salesforce Go in a sandbox. Use the working subscription-selling setup to evaluate your implementation before production.
products:
  - Revenue Cloud
release: "264"
---
# Use the Revenue Cloud Subscription Selling Solution

Install a reference configuration and sample data from Salesforce Go in a sandbox. Use the working subscription-selling setup to evaluate your implementation before production.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Install the Subscription Selling Solution

1. Select **Salesforce Go** from the gear menu or the main Setup menu.
2. Select **Revenue Cloud**.
3. In the content type dropdown, filter by Get Started.
4. Click **Set Up** on the Subscription Selling Solution tile.
5. In Standard Installation, click **Start**.
    
    To customize the installation, select **Custom Installation**. To add sample data, select **Include Sample Data**.
6. Wait for Salesforce Go to complete the two installation groups: Revenue Cloud Foundation and Product and Pricing Solution. Installation can take a few minutes.
7. Confirm that the solution shows Installed and 2 of 2 Steps Completed.
8. Expand Install Revenue Cloud Subscription Selling and review the completed actions.

The installed solution turns on core Revenue Cloud capabilities and adds metadata and sample data for product catalog management, pricing, quoting, and ordering.

## Configure Product Catalog and Pricing After Installation

Refresh decision tables and connect the default pricing procedure to predefined schedules so that product discovery and quoting use accurate prices and discounts.

Before you Start

- Complete the solution installation that adds the sample data and predefined price adjustment schedules.
- Find and select **Price Adjustment Schedules** from the App Launcher. Have the record IDs for these price adjustment schedule records available.
    - Standard Price Adjustment Tier
    - Standard Bundle Based Adjustment
    - Standard Attribute Based Adjustment

You can locate the value of your variable by going to the related record. For example, to locate a price adjustment schedule ID for a price adjustment tier, open the Standard Price Adjustment Tier record page. The price adjustment schedule ID shows in the browser’s URL.

![Price Adjustment Schedules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/go/go_PAS.jpg)

![Price Adjustment Schedule ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/go/go_PAS_URL.jpg)

Similarly, locate the price adjustment schedule record IDs for Standard Attribute Based Adjustment and Standard Bundle Based Adjustment.

1. Refresh your decision tables.
    1. From Setup, go to **Decision Tables**.
    2. Refresh these decision tables.
        
        - Attribute Discount Entries
        - Bundle Based Adjustment Entries
        - Price Book Entries V2
        - RLM\_ProductCategoryQualification
        - RLM\_ProductQualification
        - Volume Discount Entries
    3. Confirm that each refresh completes successfully.
        
        The refreshed tables apply the installed sample data so that product discovery and quoting use current product qualifications, prices, and discounts.
2. Set the price adjustment schedule constants.
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Open the Revenue Cloud Default Pricing Procedure (Rev Mgmt).
    3. Deactivate the pricing procedure.
    4. On the Pricing Procedure builder canvas, click ![Resource Manager icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_elements_icon.png).
    5. Under Constants, select VolumePASIdConstant, and enter the record ID for Standard Price Adjustment Tier from the browser URL.
    6. Similarly, select AttributePASIdConstant, and enter the record ID for Standard Attribute Based Adjustment.
    7. Finally, select BundlePASIdConstant, and enter the record ID for Standard Bundle Based Adjustment.
    8. Save your changes.![Edit resource modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/go/go_edit_resource.jpg)
    9. Save your pricing procedure.
    10. Activate the Revenue Cloud Default Pricing Procedure (Rev Mgmt).
    11. The pricing procedure now uses the predefined schedules to apply volume, bundle-based, and attribute-based discounts.