---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbc9efa9fdda28be5a35fb2853fcaa1636ce39705e3ea0edf9a808cdbe875f4a
title: Add Data to Your Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_create_add_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_create_add_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd0b6be81b50fc3f0994666ebe25ae70e5fef79abacede017dacc2ef46170200
description: You can add data to your widget by selecting the measurements and dimensions you want to display. This step is mandatory because you can’t save the widget without data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add Data to Your Widget

You can add data to your widget by selecting the measurements and dimensions you want to display. This step is mandatory because you can’t save the widget without data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d21709e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d21709e38 ">To add data to your widget </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21709e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

These icons help you recognize the difference between measurements and dimensions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Measurements</td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_measure.png" alt="cross-hatch symbol"></span></td></tr><tr class=""><td class="slds-cell-wrap">Dimensions</td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_dimension.png" alt="dimension icon"></span></td></tr><tr class=""><td class="slds-cell-wrap">Dates</td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_dates.png" alt="calendar icon"></span></td></tr><tr class=""><td class="slds-cell-wrap">Filtered Measurements</td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_filter.png" alt="funnel filter icon"></span></td></tr><tr class=""><td class="slds-cell-wrap">Calculated measurements and dimensions</td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_sum.png" alt="sigma compute icon"></span></td></tr></tbody></table>

1. Go to the widget you’re adding data to. Make sure that you’re in edit mode.
2. Select the **Data** tab.
3. Click the plus sign (**+** Add Field).
    
    By default, Marketing Cloud Intelligence enables the Suggested quick filter and suggests fields based on the fields you have in other widgets on the page. You can use these suggestions or select your own measurements or dimensions.
4. Select the measurements and dimensions you want to display in your widget. Your data is added automatically to the widget, and it updates in real time.
5. To add calculated fields, including calculated dimensions, calculated measurements, and filtered measurements, click **Add Calculated Fields**.
6. After you’re done adding data, save your widget.

Now you can add filters and design your widget.