---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e13690bc4219ece3d6ab45adb4889b8c86b8514e2bd26b818ccd8e97b79fb30
title: Add Data to Your Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_widgets_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59fb025a4d1bb6dcb836d47c02a69469685bc3b0cbf43b60ab784f38e96d92a8
description: You can add data to your widget by selecting the measurements and dimensions you want to display. This step is mandatory because you can’t save the widget without data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add Data to Your Widget

You can add data to your widget by selecting the measurements and dimensions you want to display. This step is mandatory because you can’t save the widget without data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53850e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53850e54 ">To create, edit, and apply filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53850e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

Intelligence Reports has icons for measurements and dimensions to help you easily recognize and select the entities you’re looking for.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong>Measurements</strong></td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/dato_viz_measure.png" alt="cross-hatch symbol"></span></td></tr><tr class=""><td class="slds-cell-wrap"><strong>Dimensions</strong></td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/dato_viz_dimension.png" alt="dimension icon"></span></td></tr><tr class=""><td class="slds-cell-wrap"><strong>Dates</strong></td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/dato_viz_dates.png" alt="calendar icon"></span></td></tr><tr class=""><td class="slds-cell-wrap"><strong>Filtered Measurements</strong></td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/dato_viz_filter.png" alt="funnel filter icon"></span></td></tr><tr class=""><td class="slds-cell-wrap"><strong>Calculated measurements and dimensions</strong></td><td class="slds-cell-wrap"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/dato_viz_sum.png" alt="sigma compute icon"></span></td></tr></tbody></table>

1. In edit mode, select the widget you’re adding data to.
2. Make sure that you’re in the **Data** tab.
3. If you’re adding data to a new widget, click the plus (**+**) icon and add the data.
4. If you’re adding data to an existing widget, click the plus (**+**) icon in the Fields section.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note
    
    - By default, Intelligence Reports enables the suggested quick filter and suggests fields based on the fields you have in other widgets on the page. You can use these suggestions or select your own measurements or dimensions. To disable the suggestions, click **Suggestion**.
    - If the max number of allowed measurements or dimensions are already added to the widget, you must remove the existing entity, and only then add the new dimension or measurement.
5. Select the measurements or dimensions you want to display in your widget. Your data is added to the widget automatically, and it updates in real time.
6. To add customized dimensions and measurements, Click **Add Calculated Fields**. You can also create and manage your calculated fields in the Setup tab.
7. Save your widget.
8. Add filters and design your widget.