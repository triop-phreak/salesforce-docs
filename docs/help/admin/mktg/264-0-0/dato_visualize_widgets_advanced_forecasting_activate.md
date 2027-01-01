---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff5e9507eeceeaff396a2618710dff18176bd3902ee8beff61676f4aa7ea7c0
title: Activate Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_advanced_forecasting_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_advanced_forecasting_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2cc1a9016d7ccc703cabee03670567dd4755b053c58a077279dc5264a933e94
description: Forecasting is available within the bar graph widget when using a date dimension (day, month, or week).
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Activate Forecasting

Forecasting is available within the bar graph widget when using a date dimension (day, month, or week).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d39039e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d39039e38 ">To activate forecasting</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39039e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

1. Click the measurement you want to add forecasting to.
2. Enter the **Options** menu.
3. To turn on forecasting, select **Forecasting**. These options are available:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.985507246376812%">
              <col style="width:71.01449275362319%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Type</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li><strong class="uicontrol">Auto</strong> — Extend the widget time frame by 25%. </li>

                    <li><strong class="uicontrol">Exactly</strong> — Choose the number of days in the forecast length. </li>

                    <li><strong class="uicontrol">Until</strong> — Choose the end date for the forecast period.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Forecast Length</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Defined automatically based on the data you have in your workspace. The more data
                  and repeating patterns you have in your workspace, the better Marketing Cloud
                  Intelligence’s forecasting capabilities. </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Forecast Model</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The forecasting method with the highest-quality score is selected. You can keep the
                  automated process AUTO. Then, each time the widget is loaded, the platform selects a
                  different method depending on the data retrieved and the method’s quality score.
                  Alternatively, you can specify a model that is always used for this measurement from the
                  dropdown list. The quality score for each method is displayed next to the method’s name.
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Ignore last X</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">This option allows you to ignore the number of days inserted in the forecasting
                  calculation. This option is suitable for cases where the data for the last number of days
                  is incomplete and you don’t want to include it in the calculation. </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong class="uicontrol">Show Description</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">When checked, a tool-tip appears at the top-right side of the widget displaying the
                  selected forecasting method and its quality score for each relevant measurement. </td>

              </tr>
            </tbody>
          </table>