---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 002c0e1ffa8e408e45ec2158df2ac92b498fe2b7ba37d201f24b1913979598cc
title: Add a Filter to a Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_create_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_create_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1463ef469b581cf66510e9980346d5e95c11246f65cc1e3c651d2dce1aba32ea
description: Narrow what a widget shows by adding a filter, for example, limiting results to a particular campaign.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add a Filter to a Widget

Narrow what a widget shows by adding a filter, for example, limiting results to a particular campaign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d93128e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d93128e38 ">To apply a filter to a widget </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93128e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

1. On the Visualize tab, select the widget you want to add a filter to, and then click the edit icon.
2. Click the **Filters** tab. The top of the page shows the date filter and how the widget results are sorted.
3. Click **Add Filter**. Search for the field that you want to filter by, and enter the condition.
    
    You can add as many filters as you want.
4. Click **Close** and then save the page

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_example.png)

Example

In the example below, the widget inherits its date filtering from the page and displays the top 20 results, which is the default setting for the Bar Graph widget. By default, this widget is sorted by the first measurement in descending order, but you can modify how it’s sorted by clicking the filter icon.

![filters example in add widget panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_filter_ex.png)

- **[Apply a Dimension Filter to a Page](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_dimension_filter.htm&release=264.0.0&type=5)**  
    Filter a page to a dimension from a widget. For example, filter the page to show the results of a specific product