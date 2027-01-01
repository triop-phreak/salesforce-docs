---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 693ba78f0e66aa7b92754782830265dd6b5566adfc6385e290ce1313564751cd
title: Review B2C Commerce Einstein Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_commerce_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_commerce_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 027cc2d09687ebe5de0b1bd5526e7340b531f9d2598b486c2be9af7af0cff7ee
description: Use B2C Commerce Einstein Insights to see which products shoppers most often buy in the same basket.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Review B2C Commerce Einstein Insights

Use B2C Commerce Einstein Insights to see which products shoppers most often buy in the same basket.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Commerce Insights uses the order and product feeds to show which products shoppers buy in the same basket. Merchandisers use that information for product bundles, deals, and complete the look suggestions.

The report captures the order and product feeds daily, and you can change that frequency. Product images aren't cached. If a product is out of stock or no longer offered, you see a missing image notification.

#### See Also

- [Manage Complete the Set Categories in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_cts_categories.htm&release=264.0.0&type=5 "Use the Review Sets tab to manage all Einstein Complete the Set categories individually or use bulk enable or disable functions.")
- [Review B2C Commerce Einstein Recommendations Reporting](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendations_reporting.htm&release=264.0.0&type=5 "Using the Einstein Dashboard in Reports and Dashboards, review the performance of Einstein recommendations.")

## View the B2C Commerce Einstein Insights Report

Choose a category, date range, and sort metric for the B2C Commerce Einstein Insights report.

1. (Optional) On the Commerce Insights page, select a category.
    
    The report uses the catalog feed's category hierarchy, which is defined in Business Manager.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The report displays the top 50 items. To narrow down results or display specific items, navigate through specific categories.
2. Select a date range for the report.
    
    The default is the previous week's data from Sunday to Saturday. You can select up to the past 30 days.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If data is missing, the orange icon provides details.
3. Select a metric to sort your data.
    
    Baskets: The collection of all online purchases submitted by a uniquely identified customer within a calendar day (12:00 AM ET to 11:59 PM ET).
    
    Sales: The online sales amount, excluding shipping and taxes, in the site's default locale currency. The number doesn't include returned items or products purchased through other channels.
    
    Units: The net sales units aggregated by product.

## Review a Product in the B2C Commerce Einstein Insights Dashboard

View basket and product details from the Commerce Insights Dashboard.

Use the dashboard to discover which other products are most often purchased with a specific product. You can also drill into products based on a date range to explore metrics on product-specific sales and top co-purchase categories.

Each row in the dashboard shows a single product and the top products purchased in the same basket.

1. To view product details, click an item.
    
    Commerce Insights provides information about baskets that contained items purchased. The Commonly Bought With table shows how many products by category were purchased with the item over the selected time range. You can also see the product purchase frequency for baskets of a certain size.
2. To return to the Commerce Insights landing page, click **Commerce Insights**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Clicking anywhere in the breadcrumb path brings you back to that page.