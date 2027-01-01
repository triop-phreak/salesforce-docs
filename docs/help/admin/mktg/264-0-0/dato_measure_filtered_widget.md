---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf9e241a95a54224dbbb00bd2add1c83f61f22fb326b7ec242d5a9dc7eb9e13
title: Create a Filtered Measurement from a Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_measure_filtered_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_measure_filtered_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 935161ac05769d1559fa17ed2c29ad4d4085057a2acef246a0a6afde1b96d921
description: A filtered measurement is used to customize a measurement to include information relating to a specific dimension attribute. You can create a filtered measurement directly from within a widget.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Filtered Measurement from a Widget

A filtered measurement is used to customize a measurement to include information relating to a specific dimension attribute. You can create a filtered measurement directly from within a widget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97763e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97763e38 ">To create filtered measurements from widgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97763e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the **Visualize** tab, go into edit mode, and then select the widget you want to create a filtered measurement for.
2. Click the **Data** tab.
3. Click the **Calculated Fields** icon and select **Filtered Measurement**. If only one measurement is allowed in the widget, the filtered measurement replaces the existing measurement. If the widget allows multiple measurements the new filtered measurement is added.
4. Define the general details:
    1. Name the filtered measurement.
    2. Select the measurement you want to filter.
    3. Add a symbol and color to appear next to the filtered measurement in reports.
5. To filter the filtered measurement by a specific date range, in the Filter section, select **Time Period**, and then select the date range.
6. To add a filter to your filtered measurement click **Add Filter** and define the filter. For example, a filter allows you to apply the filtered measurement to a specific data stream.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note To save your filtered measurement you must select a time period or add a filter.
7. Save your filtered measurement.