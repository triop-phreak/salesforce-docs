---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22113f93890b68424068f21c9bf642b32371fd426a61659390250befc80803e9
title: Calculated Insight Example SQL Expressions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_references_sample_calculated_insight_refs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_references_sample_calculated_insight_refs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d6c75bf49a5311c3cdd51929b038b4fb6adf40cb5cf0e06763ce94c7d3e293
description: Use these example SQL expressions to create calculated insights for use in near real-time item data graphs.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Calculated Insight Example SQL Expressions

Use these example SQL expressions to create calculated insights for use in near real-time item data graphs.

- **[Lifetime Value by Brand and Category Calculated Insight](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_lifetime_value_by_brand_ci_ref.htm&release=264.0.0&type=5)**  
    This insight calculates a sum of the lifetime value. You can filter the insight by brand or category.
- **[Product Top Sellers Standard Insight](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_product_sales_standard_ci_ref.htm&release=264.0.0&type=5)**  
    This insight calculates the sum of products that have been sold. Salesforce Personalization uses the output from this insight to create a list of top-selling products. The Maximize Revenue objective-based recommender requires the provided SQL code in the calculated insight.
- **[Co-Bought Standard Insight for Products](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_co_bought_standard_ci_ref.htm&release=264.0.0&type=5)**  
    This insight determines products purchased along with the product currently being viewed.
- **[Co-Browsed Standard Insight for Articles](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_co_browsed_standard_ci_ref.htm&release=264.0.0&type=5)**  
    This insight determines the articles most co-browsed in reference to the current article.