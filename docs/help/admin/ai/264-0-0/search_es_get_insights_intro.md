---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3420a8a5cd7e39b3e89425141c3c823b1ee180189d6f6645e48535c0b47d82be
title: Get Insights with Search Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_get_insights_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_get_insights_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f6d4565da4011f17988b87f71a107f2be26009f40219caa731cfcb0d563619
description: Discover actionable insights with Search Analytics. Build dashboards to analyze your data. Use insights to make changes to the search engine, optimize content, and train users.
products:
  - Cross Cloud
release: "264"
---
# Get Insights with Search Analytics

Discover actionable insights with Search Analytics. Build dashboards to analyze your data. Use insights to make changes to the search engine, optimize content, and train users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>. Search Analytics isn't available in Government Cloud.</td></tr></tbody></table>

Search Analytics works on Data Cloud with data lake objects (DLOs), data model objects (DMOs), and calculated insights (CIs). In orgs with CRM Analytics, we provide dashboards to view trends in your data. You can also build custom reports and dashboards for your Search Analytics data and share Search Analytics data across connected Data Cloud One companion orgs. See [Data Cloud Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&type=5&language=en_US).

## How Does Search Analytics Work?

Search Analytics gathers events from search-related logs and computes metrics based on these events. You can analyze these events and metrics in Data Cloud through DMOs and CIs. You can also include user data in your Search Analytics metrics to get targeted insights.

Events are either user actions or system actions. Search Analytics gathers these events.

- Queries—the user executes a query.
- Impressions—the system shows the search results.
- Interactions—the user interacts with a search result.

Metrics are aggregated over events and computed by using formulas in CIs. For example, some available metrics are the number of clicked articles and the mean reciprocal rank of the results that were interacted with. Search Analytics provides several metrics, but you can also create your own from the provided events.

## Search Analytics Dashboard

Use the dashboard to view trends in your data.

![Search Analytics dashboard showing each section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/es_search_analytics_dashboard_254.png)

See graphs about:

- Queries (1), such as the number of queries per day.
- Results (2), such as the percentage of queries with results per day.
- Interactions (3), such as the most interacted queries.
- Search Answers (4) queries where Einstein extracts the most relevant snippet and creates summarized responses tailored to user questions based on knowledge articles or other sources.
- Search Features (5), such as the number of queries per search feature per day.

## User Insights Dashboard

Use the dashboard to see daily search performance for your users.

![Search Analytics User Insights dashboard showing some search results for users.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/es_search_analytics_user_insights_dashboard_254.png)

- **[Enable Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_search_analytics.htm&release=264.0.0&type=5)**  
    To use Search Analytics, you need a Data Cloud license and Data Cloud credits. To include user data in Search Analytics, you must first enable search analytics.
- **[Enable Search Analytics for Data Cloud One Companion Orgs](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_enable_data_cloud_one.htm&release=264.0.0&type=5)**  
    Share Search Analytics data from a Data Cloud home org with Data Cloud One users in connected companion orgs.
- **[Access the Search Analytics Dashboards](https://help.salesforce.com/s/articleView?id=ai.search_es_access_search_analytics_dashboard.htm&release=264.0.0&type=5)**  
    Search Analytics provides dashboards to analyze data about search in your Salesforce org. The dashboards contain graphs to view trends about queries and articles.
- **[Understand the Search Analytics Dashboard](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_use_dashboard.htm&release=264.0.0&type=5)**  
    Explore the components in the Search Analytics Dashboard, including the data model objects (DMOs) and calculated insights (CIs) that power the data and what each chart or table shows.
- **[Create a Case Closure Calculated Insight](https://help.salesforce.com/s/articleView?id=ai.search_es_SA_case_closure_CI.htm&release=264.0.0&type=5)**  
    Create a calculated insight (CI) with case-related metrics by using example SQL expressions. Use the CI to see how many interactions happen before the case is closed, to analyze case-related metrics, and to build dashboards.
- **[Update the Date Filter in Search Analytics Calculated Insights](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_ci_date_filter.htm&release=264.0.0&type=5)**  
    Calculated insights (CIs) power the data in the Search Analytics dashboards. Some Search Analytics CIs filter out older data so you can make decisions based on the most up-to-date information. To customize CIs and see data for specific data ranges, you can update the SQL expressions.
- **[Search Analytics Considerations](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_considerations.htm&release=264.0.0&type=5)**  
    Keep a few considerations in mind when using Search Analytics.
- **[Search Analytics Reference](https://help.salesforce.com/s/articleView?id=ai.search_analytics_reference.htm&release=264.0.0&type=5)**  
    Learn about the data model objects (DMOs) and calculated insights (CIs) that Search Analytics uses.
- **[Billing Considerations for Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_billing.htm&release=264.0.0&type=5)**  
    Search Analytics gives you visibility into search performance through dashboards that show usage and behavior metrics. Search Analytics runs on Data 360 calculated insights, queries, and data prep, which impacts credit consumption in these usage types rather than incurring a flat fee.

#### See Also

- [Billing Considerations for Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_billing.htm&release=264.0.0&type=5 "Search Analytics gives you visibility into search performance through dashboards that show usage and behavior metrics. Search Analytics runs on Data 360 calculated insights, queries, and data prep, which impacts credit consumption in these usage types rather than incurring a flat fee.")
- [Data Cloud Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&type=5&language=en_US)
- [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&type=5&language=en_US)
- [Data Cloud Glossary of Terms](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&type=5&language=en_US)
- [Get Relevant Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_ai_search_answers.htm&release=264.0.0&type=5 "Resolve issues quickly and deflect cases with Einstein Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources. Enter a question or phrase in the global search bar, the Knowledge sidebar on the case console, or from Experience Cloud sites. Search Answers extracts the most relevant response or provides an AI-generated response from your knowledge or Data Cloud data model object (DMO) sources. Search Answers supports only English queries and searches only English language articles and DMO fields.")