---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e98d028688e5279f006afc2a5544da10a8c42b22a46605d990134001865c3b6e
title: Create Bins from Measure Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_viz_create_bins_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_viz_create_bins_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b82016e8a8b98d798f14258d59b289b30d4b61e8e8a66a6f71ba816dc9e4bd7
description: Group continuous measure values into ranges, called bins, to simplify analysis and reveal patterns in your Tableau Next data. Create bins to segment values into intervals without changing the underlying data.
products:
  - Tableau Next
release: "264"
---
# Create Bins from Measure Values

Group continuous measure values into ranges, called bins, to simplify analysis and reveal patterns in your Tableau Next data. Create bins to segment values into intervals without changing the underlying data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16890e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16890e56 ">To use bins in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16890e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, create bins on Sales to group order values into ranges and identify which sales ranges contribute the most revenue.

1. Create a bin.
    
    1. In the Data pane, from the measure field's context menu, select **Create Bin**.
    2. In the Create Numeric Bin window, enter the bin's name, and optionally, a description.
    3. Enter a value for the bin size.
    4. Preview the bin ranges and adjust the bin size if needed.
    
    ![Tableau Next Create Bin dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_bin.png)
2. Save the bin.
3. Apply the bin to your visualization.
    
    ![Tableau Next histogram with bin applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_bins.png)