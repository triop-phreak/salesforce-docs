---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d057b5f6a52cd7b9381da8eaafbb0144342dd57d652a7fd3b94b29e8776aab8b
title: Enable Search Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_enable_search_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_enable_search_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 676aeab110e3b41158936edfa368131b41f9fc3af81b5e32a8c6e7136930e34b
description: To use Search Analytics, you need a Data Cloud license and Data Cloud credits. To include user data in Search Analytics, you must first enable search analytics.
products:
  - Cross Cloud
release: "264"
---
# Enable Search Analytics

To use Search Analytics, you need a Data Cloud license and Data Cloud credits. To include user data in Search Analytics, you must first enable search analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>. Search Analytics isn't available in Government Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18681e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e58 ">To modify Einstein Search Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Search, and then select **Settings**.
2. In the feature box, select **Generate Search Analytics**.
3. Save your changes.
4. To enhance search analytics insights with user data, select **Include user data in Search Analytics**.
    
    When you include user data in Search Analytics, the userId and userLicense fields are added to the SearchAnalyticsQueries DLO and DMO. The Search Analytics dashboard is also enhanced with the Search Analytics User Insights dashboard and four additional CIs: Daily Users, Daily Queries per User, Daily Impressions per User, and Daily Interactions per User.
5. Save your changes again.

#### See Also

- [Billing Considerations for Search Analytics](https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_billing.htm&release=264.0.0&type=5 "Search Analytics gives you visibility into search performance through dashboards that show usage and behavior metrics. Search Analytics runs on Data 360 calculated insights, queries, and data prep, which impacts credit consumption in these usage types rather than incurring a flat fee.")