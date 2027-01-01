---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1abf84948d567f8545e07169c8d29cb91f9686602e6484ca6e97bdb52f4c44bd
title: Search Analytics Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_analytics_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_analytics_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61248a62873efdf0bb3b4455541a629e5085c312790b611de5e83502811fdb47
description: Learn about the data model objects (DMOs) and calculated insights (CIs) that Search Analytics uses.
products:
  - Cross Cloud
release: "264"
---
# Search Analytics Reference

Learn about the data model objects (DMOs) and calculated insights (CIs) that Search Analytics uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>. Search Analytics isn't available in Government Cloud.</td></tr></tbody></table>

You can’t edit the Search Analytics DMOs, but you can [create new DMOs in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&language=en_US). To create additional CIs in Data Cloud, see [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&language=en_US).

- **[Search Queries DMO](https://help.salesforce.com/s/articleView?id=ai.search_queries_dmo.htm&release=264.0.0&type=5)**  
    The Search Queries DMO is a Data Cloud data model object (DMO) for a specific search query, such as the date of the query and the number of results the query found.
- **[Search Interactions DMO](https://help.salesforce.com/s/articleView?id=ai.search_interactions_dmo.htm&release=264.0.0&type=5)**  
    The Search Interactions DMO is a Data Cloud data model object (DMO) for a specific interaction on a search result, such as clicks, hovers, and attachments.
- **[Search Results DMO](https://help.salesforce.com/s/articleView?id=ai.search_results_dmo.htm&release=264.0.0&type=5)**  
    The Search Results DMO is a Data Cloud data model object (DMO) for a specific search result for a query.
- **[Search Analytics Calculated Insights](https://help.salesforce.com/s/articleView?id=ai.search_es_SA_CI_Maps.htm&release=264.0.0&type=5)**  
    Search Analytics provides calculated insights (CIs) containing metrics about queries, articles, and interactions. Each CI is created with data model objects (DMOs). These tables contain the relationships between the CIs and DMOs.