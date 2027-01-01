---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd6fba8de2653f5c6ad93121671eee676888eef8ffec13feec87e490d2104c5b
title: Update the Date Filter in Search Analytics Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_search_analytics_ci_date_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_ci_date_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840a863828d019a7354f2fb8c447b0b53e7073708ecd3c580b2809249644f451
description: Calculated insights (CIs) power the data in the Search Analytics dashboards. Some Search Analytics CIs filter out older data so you can make decisions based on the most up-to-date information. To customize CIs and see data for specific data ranges, you can update the SQL expressions.
products:
  - Cross Cloud
release: "264"
---
# Update the Date Filter in Search Analytics Calculated Insights

Calculated insights (CIs) power the data in the Search Analytics dashboards. Some Search Analytics CIs filter out older data so you can make decisions based on the most up-to-date information. To customize CIs and see data for specific data ranges, you can update the SQL expressions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>. Search Analytics isn't available in Government Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d29470e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29470e63 ">To create calculated insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29470e63 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

By default, these CIs include the last 3 years of data (1,095 days).

- Avg Interactions in Range
- Avg Interactions per Article in Range
- Avg Interactions per Type in Range
- Mean Reciprocal Rank by Article in Range
- MRR by Article per Platform in Range

To filter out older data and limit the Data Cloud credits used, edit each CI’s SQL query.

1. In an org with Search Analytics enabled, open Data Cloud and go to the Calculated Insights tab.
2. Edit a Search Analytics CI that includes a date filter.
3. In the SQL expression, adjust the date range for the date filter.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_example.png)

Example

This example shows the SQL expression for the Avg Interactions per Article in Range CI. To customize the date ranges used by CI, update the bolded text.

```
SELECT SUM(SASearchInteractions__dlm.NumberOfInteractions__c)/COUNT(SASearchResults__dlm.RecordId__c) as AverageInteractionsPerArticle__c FROM SASearchInteractions__dlm FULL JOIN SASearchResults__dlm on SASearchInteractions__dlm.ResultId__c = SASearchResults__dlm.ResultId__c WHERE SASearchResults__dlm.ResultRank__c <= 5 AND SASearchResults__dlm.RecordId__c REGEXP '^k[a-zA-Z][0-9a-z]' AND SASearchResults__dlm.ResultDate__c >= DATE_SUB(CURRENT_DATE(), 1095)
```

#### See Also

- [Get Insights with Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_get_insights_intro.htm&release=264.0.0&type=5 "Discover actionable insights with Search Analytics. Build dashboards to analyze your data. Use insights to make changes to the search engine, optimize content, and train users.")