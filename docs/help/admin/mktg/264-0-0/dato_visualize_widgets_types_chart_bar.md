---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ad9007366d1cf7f5db3adb0ccc1c6434920b4b4b4f172093c0102e11fe7c018
title: Create a Time-Comparison Bidimensional Bar Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_types_chart_bar.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_types_chart_bar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab689fec3d4f4a7eec1d46131fd2b68ad483207dc3d1c03c0d4e33817c0fbedc
description: A time-comparison bidimensional bar widget shows the performance of two measurements using a dimension breakdown over time.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Time-Comparison Bidimensional Bar Widget

A time-comparison bidimensional bar widget shows the performance of two measurements using a dimension breakdown over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32385e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32385e38 ">To create a chart widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32385e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Visualize** tab.
2. Select the dashboard page that you want to add a widget to.
3. Click the pencil icon, and then click the **+** icon to add the widget.
4. In the widget search box, enter time-comparison bidimensional bar.
5. Add the two measurements that you want to compare.
6. Add the dimensions that you want to show. You must add one temporal dimension and one non-temporal dimension.
    
    The first dimension added is shown as bars, and the second dimension added is shown as tabs at the bottom of the widget. To switch the dimension display from bars to tabs, drag the dimension field up or down.
7. Select the comparison method. You can select either a predefined date range or enter a date range.
8. **Show Change** is selected by default and shows the change amount in the widget. Deselect if you don't want to show change in the widget.
9. Select up to 10 decimal places.
10. To compare the data by week, select **Compare by Week Number**. For example, to compare the data for the first week of each year.
11. To indicate that a drop in a measurement value is a negative change, select **Revert Change Indicators**.

#### See Also

- [Add a Filter to a Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_create_filter.htm&release=264.0.0&type=5 "Narrow what a widget shows by adding a filter, for example, limiting results to a particular campaign.")
- [Design Your Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_design.htm&release=264.0.0&type=5 "The Design tab provides capabilities to further tailor the appearance of specific widgets on your page. You can make the widget stand out more by modifying the background and changing fonts. Widget design is based on your pre-determined page theme, so your page’s design is always cohesive and put together.")