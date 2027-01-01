---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dbc2d7d0e47ca78b58256b1e3a9aefcc2cc29e876e1211766330ea32299597b
title: Use the Advanced Product Recommendation Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_use_advanced_product_recommendation_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_use_advanced_product_recommendation_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e3d726f253dc52805a662093abe9d6847a026840787046cbf796cde07e755e
description: Get product recommendations for customers who are most likely to buy your products. View customers whose predicted product purchase scores indicate the need your attention. Prioritize the customers who need your immediate attention by profiling the customers. The predictions are based on existing snapshot data in Salesforce.
products:
  - Financial Services
release: "264"
---
# Use the Advanced Product Recommendation Dashboards

Get product recommendations for customers who are most likely to buy your products. View customers whose predicted product purchase scores indicate the need your attention. Prioritize the customers who need your immediate attention by profiling the customers. The predictions are based on existing snapshot data in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

## The Product Recommendations for Top Customers (Advanced AI) Dashboard

See product recommendations for your top customers based on their predicted product purchase scores. Set filters to see the products recommended for each branch, account, account record type, marketing segment, and predicted product purchase score. View the products recommended based on the number of related accounts and for each marketing segment.

![Product Recommendations for Top Customers Advanced AI dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/revenue_intelligence/advanced_product_recommendations_dashboard_1.png)

- The chart (1) shows the number of customers likely to buy each recommended product.
- The chart (2) shows the recommended products based on the marketing segment.

![Product Recommendations for Top Customers Advanced AI dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/revenue_intelligence/advanced_product_recommendations_dashboard_2.png)

- The chart (3) shows the recommended products based on deposit balance.
- The chart (4) shows the recommended products for each record type. To see the deposit balance for a record type in the next chart, click a sector.
- The table (5) shows customer details.

## The Top Customer Recommendations (Advanced AI) Dashboard

To see customers who are likely to buy a product, embed this dashboard on the product’s record page. View the prediction data based on the predicted product purchase score of an account.

![Top Customer Recommendations Advanced AI dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/revenue_intelligence/advanced_top_customer_recommendations_dashboard.png)

## The Top Product Recommendations (Advanced AI) Dashboard

To see a list of recommended products for an account, embed this dashboard on the account's record page. View the recommended products based on the probability of purchase.

![Top Product Recommendations Advanced AI dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/revenue_intelligence/advanced_top_product_recommendations_dashboard.png)

#### See Also

- [_Financial Services Cloud Administrator Guide_: Create an App to Recommend Products with Snapshot Data](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_product_recommendation_predictions_apps.htm)