---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd255dd9d0ae3e657707f35348687b99af0c913d053fe4e441148f1a5c64a6f6
title: Size Encoding in Tableau Next Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_size__encoding_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_size__encoding_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5179d3a633bd8e4c53849452a184004909b72a5bb51d6d7986e1aa9707517ff7
description: Use size encoding to highlight differences in values in bar, square, or circle mark types. You can base mark size on the values of the continuous measure field represented by the marks. Or, base the mark size on values of a different continuous measure field of your choice. Choose relative sizing to highlight contrast between values or absolute sizing to to apply a uniform scale based on a fixed pixel range. Combine size with color to interpret data easily
products:
  - Tableau Next
release: "264"
---
# Size Encoding in Tableau Next Visualizations

Use size encoding to highlight differences in values in bar, square, or circle mark types. You can base mark size on the values of the continuous measure field represented by the marks. Or, base the mark size on values of a different continuous measure field of your choice. Choose relative sizing to highlight contrast between values or absolute sizing to to apply a uniform scale based on a fixed pixel range. Combine size with color to interpret data easily

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

This table includes a description of the sizing modes available with size encoding in Tableau Next.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40089e57">model</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40089e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="model" class="slds-cell-wrap" style="vertical-align:top;" headers="d40089e57 ">Relative</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40089e60 ">
              <p>Set mark size proportionally based on the range of values in the selected
                continuous measure field.</p>
              <p>Minimum (% of cell) defines the smallest size a mark can appear as a percentage of
                the available cell space.</p>
              <p>Maximum (% of cell) defines the largest size a mark can appear as a percentage of
                the available cell space.</p>
              <p style="margin-bottom:0;">For example, let’s say you’re using sales for size encoding. If the minimum is set
                to 10% and maximum to 80%, the lowest sales value appears at 10% of the available
                cell size, the highest sales value appears at 80%. All other sales values scale
                proportionally between those limits.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="model" class="slds-cell-wrap" style="vertical-align:top;" headers="d40089e57 ">Absolute</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40089e60 ">Set mark size using fixed pixel values. The smallest value appears at the minimum
              pixel size and the largest at the maximum pixel size.</td>

          </tr>
        </tbody>
      </table>

## Apply Size Encoding for Data Clarity and Visual Appeal

In Tableau Next, you can emphasize differences in data values using size encoding. For example, with a circle mark type, compare product sub-categories by encoding sales on size to quickly identify top-performing sub-categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40089e165">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40089e165 ">To apply size encoding to Tableau Next visualization:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40089e165 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

1. In a visualization, double-click Sales. Or, drag and drop it onto **Rows**.
2. Drag Product Sub-Category and drop it onto **Columns**.
3. From the Marks drop-down, select Bar, Square, or Circle mark type.
4. Double-click **Size**. Or, from the Data pane, drag Sales and drop it onto **Size**.
5. Click **Size** to configure sizing options.
    
    ![Size encoding toggle options in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_sizeencoding.png)
6. Select **Relative** or **Absolute.**
7. Based on your selection, set the minimum and maximum sizes using percentages or pixels.

![Visualization in Tableau Next with size encoding applied to circle marks representing Sales by sub-category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_sizeencoded_marks.png)