---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5b1ab6397ebd91521a139f5cc7c6945114a02a53bfcb88303e2dc56367c451d
title: Recommendation Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42d4415a4c41ec17bb5d3316f8821ee53c579522156728fd56a46ee7786df0b0
description: Use Recommendation Filters to control which items the recommender suggests to your customers.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Recommendation Filters

Use Recommendation Filters to control which items the recommender suggests to your customers.

On the recommender's Filters page, you include or exclude items based on item attributes, the item the visitor is viewing, or the visitor's profile data.

- **[Add Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5)**  
    Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.
- **[Example Filters for Promotion Eligibility Criteria](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_example_filters_for_promotion_eligibility_criteria.htm&release=264.0.0&type=5)**  
    Promotions often include criteria around who is eligible to receive it. While Salesforce Personalization does not enforce end-stage validation criteria, such as meeting a minimum spend at checkout, you can suppress recommendations by filtering by profile criteria or user context.
- **[Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm&release=264.0.0&type=5)**  
    Build recommender filters that adapt to each user's context at runtime. Specify dynamic context variables for string, number, or date fields instead of fixed values, and the recommender resolves them from the personalization request.
- **[Recommendation Filter Operators](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_operators.htm&release=264.0.0&type=5)**  
    Select the appropriate operator to compare catalog fields against static values, customer profile attributes, or session context to refine recommendation logic.
- **[Filter Items with the Is Subset Operator](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_is_subset.htm&release=264.0.0&type=5)**  
    Create strict eligibility rules before showing a recommendation or promotion.