---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f912355beb644cbbdbeb793893e51214ab27d07902f43c833d1e9e9cca52fddc
title: Create a Goal Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_goal.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_goal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82ff3bae052876e510f0460761b58de2d440c4cd6bbfbb1145246f3a367f0052
description: After you create a goal in your workspace, you can visualize the goal using a goal widget. A goal widget can only be set up if you have a goal in your workspace.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Goal Widget

After you create a goal in your workspace, you can visualize the goal using a goal widget. A goal widget can only be set up if you have a goal in your workspace.

### Required Editions

Goal values are calculated by the **Average Daily Goal Value** multiplied by **Elapsed days** and appear differently depending on the selected widget.

In Goal Table Widgets, values are calculated using the number of days in the widget or page date range. For example, if today is December 27, 2023, but you're viewing a date range of December 1-31, the goal calculation uses 31 elapsed days.

In Goal Gauge Widget values never exceed the current number of elapsed days when calculating the goal. For example, if today is December 27, 2023, but you're viewing a date range of December 1-31, the goal calculation uses 27 elapsed days

.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77024e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77024e56 ">To create a widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77024e56 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. In the **Visualize** tab, double-click the page that you want to create a goal widget on.
2. Click the pencil icon, and then click the plus icon.
3. To add a widget, select the goals widget from the **Add Widget** menu. The default widget for goals is a gauge.
4. To change the widget type, click the suggested options next to the gauge (1).
5. To view additional widget options, click more (2). Add the measurements and dimension, or add both (3).
    
    ![Add Widget panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_add_widget.png)
6. To create a Goal Table widget, select the goal table from the goal widget menu.
7. Name your goal, and add pacing fields. Pacing measurements allow you to add granularity and focus on the performance of your goals. Adding a pacing field affects the visualization of the goal widget. These pacing measurements are available:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Measurement Value</strong>
              </td>
              <td class="slds-cell-wrap">The value of the measurement that the goal is targeting. For example, if the goal
                measurement is clicks and the goal is set to reach 200 clicks, the measurement value is 200.
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Period Start</strong>
              </td>
              <td class="slds-cell-wrap">The goal start date. </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Period End</strong>
              </td>
              <td class="slds-cell-wrap">The goal end date. </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Goal Value</strong>
              </td>
              <td class="slds-cell-wrap">The target number the goal measurement is set to achieve.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Remaining Value</strong>
              </td>
              <td class="slds-cell-wrap">How much of target value is left in order to achieve the goal. </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Period Days Elapsed</strong>
              </td>
              <td class="slds-cell-wrap">How many days have passed since the start date. </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Period Days Left</strong>
              </td>
              <td class="slds-cell-wrap">How many days are left until the end date. </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Daily Target</strong>
              </td>
              <td class="slds-cell-wrap">The number the measurement must reach daily in order to reach the goal. (Total goal
                value - current measurement value) / # of days left = Daily Target </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Daily Average Value</strong>
              </td>
              <td class="slds-cell-wrap">The daily average achieved up until now. To calculate this number, divide the
                measurement value by the period days elapsed.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Daily Average Goal</strong>
              </td>
              <td class="slds-cell-wrap">The number the measurement must reach every day in order to achieve the
                goal.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Predicted Value</strong>
              </td>
              <td class="slds-cell-wrap">Calculates the predicted value that the measurement reaches at the end of the goal
                period or at the end of the page or widget’s date range. <p>(Total relevant Measurement’s
                  value until today * Total Days for the goal’s period / # of days passed since the goal’s
                  start period = Predicted) </p>
                <p>If the goal’s period ends after the page or the widget’s
                  defined date range, the total days for the goal’s period are calculated through the last
                  day of the widget or page’s date range. </p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Delivery rate</strong>
              </td>
              <td class="slds-cell-wrap">The current performance rate of the goal.</td>
            </tr>
          </tbody></table>
8. To apply filters to your goal, click the **Filters** tab on the **Add Widget** menu.
9. To inherit the page filters, select **Inherit Page Filters** checkbox. This checkbox allows the goal widget to take on the same date range as the page. However, data is only displayed if the page’s date range is within the goal’s date range.
    
    For example, your goal’s date range is between January 2022 and June 2022. If the goal is set to inherit page filters, and the page is set to display data between January and February 2022, the goal automatically updates and reflects that date range. If the page is set to display data for July 2022, the goal doesn’t display any data because this date range is outside of the goal’s defined date range.
10. Save your Table Goal widget.

#### See Also

- [Goals](https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_goals.htm&language=en_US)