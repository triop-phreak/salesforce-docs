---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfa60a7c0f62c69e743368bdbc73632f9114a3db70ed81fc9489515216debb34
title: Filter Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3437f362dfb0fc6f04d11c36246bd7af9f9be029407e62194bcd38e0bdd24968
description: Apply filters in a lens to unclutter your chart and focus on the subset of data that’s most relevant for your business. You can create partial filters on measures and dimensions. You can also create global lens filters on measures, dimensions, or dates and apply them to the compare table in a single step. You can even apply filter logic to a lens or a dashboard step.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Filter Your Data

Apply filters in a lens to unclutter your chart and focus on the subset of data that’s most relevant for your business. You can create partial filters on measures and dimensions. You can also create global lens filters on measures, dimensions, or dates and apply them to the compare table in a single step. You can even apply filter logic to a lens or a dashboard step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192189e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192189e72 ">To view visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192189e72 ">Use CRM Analytics</td>

            </tr>
          </tbody>
        </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip Don’t want filters to be applied to the dataset as you drill down? Then, define filters on individual measures, which don’t persist. On the other hand, global lens filters are preserved when you switch to **View Details** or the values table.

Here’s an example to limit the view of opportunities to the ones with a substantial amount in agriculture or healthcare.

1. On the Filters tab, click the filters plus button.
    
    In the filters dialog box, aggregated measures and measures are listed at the top, followed by dates and dimensions.
2. In the filters dialog box, add the following filters:
    
    - **Industry** equals **Agriculture**
    - **Amount** greater than 100,000
    - **Industry** equals **Healthcare**
    - **Amount** greater than 200,000.
    
    ![Filter tab in Explorer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_filter_select.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note You can select a field from the data source by choosing it from the list of fields or by typing its API name into the search field.
    
    ![Searching for a field by API name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_filter_fields.png)
3. To add filter logic, click ![Filters action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/explorer_downarrow.png) in the Filters tab.
4. Select **Add Filter Logic**.
5. In Edit Filter logic, build the filter logic as follows: (1 AND 2) OR (3 AND 4) and click **Apply**.
    
    ![Explorer edit filter logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/explorer_editfilterlogic.png)
6. Adding multiple text values in filters
    1. In the filter input box, type the values you want to include, separated by commas.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note Commas act as separators, avoid using them within a single name or data point. For example, "San Francisco, CA" becomes separate filter values: "San Francisco" and "CA". These filter operators support multi-values: Contains, Does Not Contain, Starts With, Does Not Start With, Ends With, Does Not End With.

Normally, measure filters in multiple-column steps remain in the filter panel. However, in table mode, filters move to the measures to which they apply.

![Analytics compare table with measure filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_compare_table_measure_filters.png)

If a calculated column is created in table mode, then filters remain with their measures even if the lens is set to chart mode.

![Analytics line chart with measure filters located with measures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_chart_line_measure_filters.png)

You can apply filters to new measures using their context menus.