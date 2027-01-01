---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2b73ca1552afec555db7c91712a96c4195544b2bc0e8e8702b0032bc65f6cd6
title: Apply a Filter to a Related Metric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_filter_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_filter_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be6a62d9fe3065e4993ba6b15959c7df54afedcc9f4dc9e0a8a1e426671e0ad3
description: Use submetrics to provide additional granularity and track more detailed performance indicators. A submetric breaks down the main metric into more specific, actionable data points.
products:
  - Data 360
release: "264"
---
# Apply a Filter to a Related Metric

Use submetrics to provide additional granularity and track more detailed performance indicators. A submetric breaks down the main metric into more specific, actionable data points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14473e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14473e63 ">To apply a filter to a related metric:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14473e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, Revenue is the main metric. You can add submetrics like “Revenue, Year to date, EMEA region” to see year-to-date revenue in EMEA, or “Revenue, Year to date, US-East region” for the US-East region. You can also track “Revenue, Month to date” to view revenue for the current month across all regions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note You can only create and edit submetrics via the Metrics tab in the Semantic Layer tab.

1. In Data Cloud, on the Semantic Layer tab, select the Metrics tab.
2. Search for the metric that you want to add a submetric to.
3. From the options menu, select **Add Sub-Metric**.
    
    ![Adding sub-metric](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Submetric_Add.png)
4. In the Sub-Metric Setup pane, enter a unique name and API name.
5. Add filters to the metric for greater granularity and better insights. For example, if you’re working with a sales performance metric, you can create a submetric with filters for specific regions or product categories to analyze how each region or product contributes to overall sales.
6. Click **Save**.