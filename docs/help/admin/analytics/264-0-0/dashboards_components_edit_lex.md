---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fa29df8e235259208d52e1c2a753ac44010f41a74b473c3109c45e77408f601
title: Edit and Customize Lightning Experience Dashboard Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_components_edit_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_components_edit_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a8bb79834912bd121cea2e40155fb4f402475eb9cc4f984137fe2700b5e60ba
description: Get your Lightning Experience dashboard widgets to show exactly what you want.
products:
  - Cross Cloud
release: "264"
---
# Edit and Customize Lightning Experience Dashboard Widgets

Get your Lightning Experience dashboard widgets to show exactly what you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45009e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e82 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

1. Add a dashboard widget by clicking **\+ Widget**, or edit an existing one by clicking ![the pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_pencil.png) on the widget.
2. Set dashboard widget properties.
3. If adding a widget, click **Add**. Or, if editing an existing widget, click **Update**.
4. Click **Save**.
    
    For help with setting up dashboard widget properties, refer to this table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45009e196">Widget</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45009e199">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Bar Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_hbar.png" alt="Horizontal bar chart"></span>
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_vbar.png" alt="Vertical bar chart icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>A bar chart shows values as horizontal lengths, so this format can be
                        good for comparing distance or time. Use a bar chart when you have a
                        summary report with a single grouping, or you only want to display one
                        grouping. </p>
                      <p style="margin-bottom:0;">For example, to see the amount in each sales stage in a report, select
                        <samp class="parmname">Sum of Amount</samp> as the <samp class="parmname">X-axis</samp>
                        and <samp class="parmname">Stage</samp> as the <samp class="parmname">Y-axis</samp>. The
                        chart displays 1 bar for each stage, with the length proportional to the
                        total opportunity amount.
                      </p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Y-Axis</strong> and <strong>X-Axis</strong> – Choose a group (horizontal bar
                          charts) or a measure (vertical bar chart) to display on each axis. If
                          applicable, click <strong class="uicontrol">+ Group</strong> or <strong class="uicontrol">+
                            Measure</strong> to chart more groups or measures.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Show Values</strong> – Specify whether chart segments display values,
                          or not.</li>

                        <li><strong>Show Chatter Photos</strong> (Horizontal bar charts only) – Choose
                          whether to display Chatter photos, or not. Table must be grouped by a
                          user or group name field, such as Opportunity Owner.</li>

                        <li><strong>Y-Axis Range</strong> or <strong>X-Axis</strong> – Set the axis range. To let
                          Salesforce automatically set axis range, select
                          <strong class="uicontrol">Automatic</strong>. To set your own range, select
                          <strong class="uicontrol">Customize</strong> and then enter the range limits in
                          <strong class="uicontrol">Min</strong> and <strong class="uicontrol">Max</strong>.
                        </li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Then Sort By</strong> – If applicable, choose how to sort second-level
                          groups or measures displayed in the bar chart. Click the arrow icon to
                          change sort direction between ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record or another website. For more information, see
                          Link
                          a Dashboard Component to a Website or Salesforce Record in Salesforce
                          Help.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          bar chart.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Stacked Bar Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_stackedhbar.png" alt="Stacked horizontal bar chart icon"></span>
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_stackedvbar.png" alt="Stacked vertical bar chart"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Use a stacked bar chart when you have multiple groupings and are
                        interested in the proportions between values in each grouping and each
                        grouping's total.</p>
                      <p style="margin-bottom:0;">For example, compare the status of leads by campaign, and also to
                        compare the totals for each status. Set record count as the
                        <samp class="parmname">X-axis</samp>, status as the
                        <samp class="parmname">Y-axis</samp>, and campaign as the <samp class="parmname">Stack
                          By</samp> value. The chart displays a single bar for each status,
                        broken down by campaign, with each campaign shown in a different
                        color.
                      </p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Y-Axis</strong> and <strong>X-Axis</strong>– Choose a group (horizontal bar
                          charts) or a measure (vertical bar chart) to display on each axis. If
                          applicable, click <strong class="uicontrol">+ Group</strong> or <strong class="uicontrol">+
                            Measure</strong> to chart more groups or measures.</li>

                        <li><strong>Stack By</strong> – Choose which group to stack by.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Stack to 100%</strong> – Specify whether to stack the bar chart to
                          100%, or not.<p>Stack to 100% when you have multiple groupings and are
                            interested in the proportions between values in each grouping and
                            each grouping's total.</p>
                        </li>

                        <li><strong>Y-Axis Range</strong> or <strong>X-Axis</strong> – Set the axis range. To let
                          Salesforce automatically set axis range, select
                          <strong class="uicontrol">Automatic</strong>. To set your own range, select
                          <strong class="uicontrol">Customize</strong> and then enter the range limits in
                          <strong class="uicontrol">Min</strong> and <strong class="uicontrol">Max</strong>.
                        </li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Then Sort By</strong> – If applicable, choose how to sort second-level
                          groups or measures displayed in the bar chart. Click the arrow icon to
                          change sort direction between ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record or another website. For more information,
                          see
                          Link a Dashboard Widget to a Website or Salesforce Record in
                          Salesforce Help.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          bar chart.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Line Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_line.png" alt="Line chart icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Line charts are good for showing changes in the value of an item over a
                        series of points in time, such as week to week. Use a line chart when
                        you have one important grouping representing an ordered set of data and
                        one value to show.</p>
                      <p style="margin-bottom:0;">Line charts are useful for showing data over time. For example, to see
                        the numbers of leads created each month in a report, set record count as
                        the <samp class="parmname">Y-axis</samp> and created month for the
                        <samp class="parmname">X-axis</samp>. The chart displays a line connecting the
                        record count totals for each month. Salesforce doesn't plot missing
                        (null) values.
                      </p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>X-Axis</strong> – Choose a group to display on the x-axis. If
                          applicable, click <strong class="uicontrol">+ Group</strong> to chart another
                          group.</li>

                        <li><strong>Y-Axis</strong> – Choose a measure to display on the y-axis. If
                          applicable, click <strong class="uicontrol">+ Measure</strong> to chart another
                          measure.</li>

                        <li><strong>Cumulative</strong> – Specify whether the line chart is cumulative, or
                          not.<p>Use a cumulative line chart when you have one important
                            grouping representing an ordered set of data and one value to show,
                            summed over time.</p>
                          <p>For example, see the total number of closed
                            opportunities by day for each of the last three months. Set amount
                            as the <samp class="parmname">Y-axis</samp>, closing day as the
                            <samp class="parmname">X-axis</samp>, and closing month as the
                            <samp class="parmname">Group</samp> value. The chart displays a line for
                            each month, with the line’s height representing the
                            cumulative number of closed opportunities up to and including that
                            day.
                          </p>
                        </li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Y-Axis Range</strong> – Set the axis range. To let Salesforce
                          automatically set axis range, select <strong class="uicontrol">Automatic</strong>.
                          To set your own range, select <strong class="uicontrol">Customize</strong> and
                          then enter the range limits in <strong class="uicontrol">Min</strong> and
                          <strong class="uicontrol">Max</strong>.
                        </li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Show Values</strong> – Specify whether points on the line display
                          values, or not.</li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Then Sort By</strong> – If applicable, choose how to sort second-level
                          groups or measures displayed in the bar chart. Click the arrow icon to
                          change sort direction between ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record
                          or another website. For more information, see
                          Link
                          a Dashboard Widget to a Website or Salesforce Record in Salesforce
                          Help.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          line chart.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Donut Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_donut.png" alt="Donut chart icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Use a donut chart when you have multiple groupings and want to show
                        both the proportion of a single value for each grouping against the
                        total, and the total amount itself.</p>
                      <p style="margin-bottom:0;">For example, see the breakdown of your case queue by case status in a
                        report, and the total number of cases. Set record count for
                        <samp class="parmname">Value</samp> and status for <samp class="parmname">Sliced
                          By</samp>. The chart displays a donut made up of wedges, each
                        wedge representing a case status. Wedge size is proportional to the
                        numbers of cases. The total number of cases for all statuses is shown in
                        the middle.
                      </p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Value</strong> – Choose a measure to display on the donut chart.</li>

                        <li><strong>Sliced By</strong> – Choose a group to slice the donut by.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Show Values</strong> – Show values on each donut group (slice). Each
                          value is representative of a summary value, like average or record
                          count, for the group.</li>

                        <li><strong>Show Percentages</strong> – Show percentages on each donut group
                          (slice).</li>

                        <li><strong>Combine Small Groups into “Others”</strong> – Show each group (slice)
                          that represents 3% or less of the total as a new group called
                          “Others”.</li>

                        <li><strong>Show Total</strong> – Display a total in the center of the donut
                          chart.</li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Label Groups</strong> – Specify whether to label sliced wedges with
                          values, percentages, or no labels.</li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record
                          or another website. For more information, see
                          Link
                          a Dashboard Widget to a Website or Salesforce Record in Salesforce
                          Help.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          donut chart.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Funnel Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_funnel.png" alt="Funnel chart icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Use a funnel chart when you have multiple groupings in an ordered set
                        and want to show the proportions among them.</p>
                      <p style="margin-bottom:0;">For example, to see the number of opportunities in each stage in a
                        report, set amount for <samp class="parmname">Value</samp> and stage for
                        <samp class="parmname">Color By</samp>. Since the <samp class="parmname">Opportunity:
                          Stage</samp> field is an ordered picklist, the stages are sorted
                        in the same order as the picklist. Funnel charts are useful for showing
                        the flow of opportunities through the stages; a substantially larger
                        segment can indicate a bottle-neck at that stage.
                      </p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Value</strong> – Choose a measure to display on the funnel chart.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Color By</strong> – Choose a group to display in the funnel
                          chart.</li>

                        <li><strong>Label Groups</strong> – Specify whether to label sliced wedges with
                          values, percentages, or no labels.</li>

                        <li><strong>Show Values</strong> – Specify whether chart segments display values,
                          or not.</li>

                        <li><strong>Show Percentages</strong> – Specify whether chart segments display
                          percentages, or not.</li>

                        <li><strong>Combine Small Groups into “Others”</strong> – Show each group (slice)
                          that represents 3% or less of the total as a new group called
                          “Others”.</li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record
                          or another website. For more information, see Link a Dashboard Widget
                          to a Website or Salesforce Record in Salesforce Help.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          funnel chart.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Scatter Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_scatter.png" alt="Scatter chart icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Use scatter charts to show meaningful information using one or two
                        groups of report data plus measures.</p>
                      <p style="margin-bottom:0;">For example, see how stage duration correlates with the number of
                        activities for opportunities. Group your report by <samp class="parmname">Opportunity
                          Name</samp>. Then set <samp class="parmname">X-Axis</samp> on the chart to
                        <samp class="parmname">Record Count</samp> and <samp class="parmname">Y-Axis</samp> to
                        <samp class="parmname">Stage Duration</samp>. The chart shows a dot for each
                        opportunity. At a glance, you can tell if the stage duration is shorter
                        for opportunities that have more activities.
                      </p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>X-Axis</strong> – Choose a measure for the x-axis.</li>

                        <li><strong>Y-Axis</strong> – Choose a measure for the y-axis. </li>

                        <li><strong>Detail</strong> – Choose a group to plot on the scatter chart.</li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Add</strong> – Choose a second group to plot on the scatter
                          chart.</li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Then Sort By</strong> – If applicable, choose how to sort second-level
                          groups or measures displayed in the bar chart. Click the arrow icon to
                          change sort direction between ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record
                          or another website. For more information, see
                          Link
                          a Dashboard Widget to a Website or Salesforce Record in Salesforce
                          Help.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          scatter chart.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Gauge Charts</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_gauge.png" alt="Gauge chart icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>A gauge is used to see how far you are from reaching a goal. It
                        displays a single value, such as closed deals.</p>
                      <p style="margin-bottom:0;">For example, use a gauge to see how close you’re to meeting your target
                        revenue.</p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Measure</strong> – Choose a measure for the gauge chart.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Shorten Number</strong> – Choose whether to shorten numbers, or
                          not.<p>Shorten numbers to display approximations that take up less
                            space (for example, 1,876 becomes 1.9k), or view the full number for
                            to-the-digit accuracy.</p>
                        </li>

                        <li><strong>Show Range</strong> – Choose whether to show or hide a range.</li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Segment Ranges</strong> – Choose breakpoints and colors for segments
                          on the gauge.</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record
                          or another website. For more information, see
                          Link
                          a Dashboard Widget to a Website or Salesforce Record in Salesforce
                          Help.</li>

                        <li><strong>Title</strong> – Give the chart a title.</li>

                        <li><strong>Subtitle</strong> – Give the chart a subtitle.</li>

                        <li><strong>Footer</strong> – Give the chart a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Metric
                    Components</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_metric.png" alt="Metric component icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Use a metric when you have one key value to display.</p>
                      <p style="margin-bottom:0;">For example, show the total number of customer support cases filed
                        today.</p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Measure</strong> – Choose a measure for the metric
                          chart.</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Shorten Number</strong> – Choose whether to shorten numbers, or
                          not.<p>Shorten numbers to display approximations that take up less
                            space (for example, 1,876 becomes 1.9k), or view the full number for
                            to-the-digit accuracy.</p>
                        </li>

                        <li><strong>Show Range</strong> – Choose whether to show or hide a range.</li>

                        <li><strong>Segment Ranges</strong> – Choose breakpoints and colors for segments
                          on the
                          component.</li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Custom Link</strong> – Link from a dashboard widget to a Salesforce
                          Record
                          or another website. For more information, see
                          Link
                          a Dashboard Widget to a Website or Salesforce Record in Salesforce
                          Help.</li>

                        <li><strong>Title</strong> – Give the
                          component
                          a title.</li>

                        <li><strong>Subtitle</strong> – Give the
                          component
                          a subtitle.</li>

                        <li><strong>Footer</strong> – Give the
                          component
                          a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p>Lightning Dashboard Table</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_chart_icon_table_lightning.png" alt="Lightning dashboard table icon"></span>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p>Show up to 200 records and 10 columns and from any field in a source
                        report’s report type. The available fields in a Lightning dashboard
                        table come from the source report’s report type, so you can show fields
                        as columns in Lightning dashboard tables that aren’t included as columns
                        in the source report.</p>
                      <p>Lightning tables aren’t available in Salesforce Classic. You can’t add
                        them from the Classic dashboard builder, nor can you see them when you
                        view a dashboard in Salesforce Classic.</p>
                      <p style="margin-bottom:0;">If a dashboard hasn’t been refreshed for 7 days, then Lightning
                        dashboard tables display no data. Instead, they prompt dashboard viewers
                        to refresh the dashboard. After refreshing the dashboard the Lightning
                        dashboard table shows data as normal.</p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Use chart settings from report</strong> – Display the source report’s
                          chart. To customize the chart, either deselect <strong class="uicontrol">Use chart
                            settings from report</strong> or edit the report chart.</li>

                        <li><strong>Columns</strong> – Choose columns from fields in the source report’s
                          report type. To add a column, search for it and select it from the
                          <strong class="uicontrol">Add column</strong> field.<p>To reorder columns, drag
                            them up or down. The top columns appear on the left-hand side of the
                            table, and the bottom columns appear on the right.</p>
                          <p>To remove a
                            column, find it in the Columns list and click <strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_button_x.png" alt="Remove column icon"></span></strong>. To remove all columns, click <strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_button_remove.png" alt="Remove all icon"></span></strong>.</p>
                        </li>

                        <li><strong>Sort By</strong> – Choose how to sort groups or measures displayed in
                          the bar chart. Click the arrow icon to change sort direction between
                          ascending (<strong class="uicontrol"><a name="dashboards_components_edit_lex__image_phy_vcd_lhb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" id="dashboards_components_edit_lex__image_phy_vcd_lhb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and
                          descending (<strong class="uicontrol"><a name="dashboards_components_edit_lex__image_qhy_vcd_lhb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" id="dashboards_components_edit_lex__image_qhy_vcd_lhb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Then Sort By</strong> – If applicable, choose how to sort second-level
                          groups or measures displayed in the bar chart. Click the arrow icon to
                          change sort direction between ascending (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png" alt="Ascending arrow"></span></strong>) and descending
                          (<strong class="uicontrol"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:19px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png" alt="Descending arrow"></span></strong>).</li>

                        <li><strong>Display Units</strong> – Choose how to display values. Shortened
                          Number automatically chooses a unit appropriate for your data and
                          abbreviates it. Shorten numbers to display approximations that take up
                          less space (for example, 1,876 becomes 1.9k), or view the full number
                          for to-the-digit accuracy. Full Number displays the actual values.
                          Other options are Hundreds, Thousands, Millions, Billions, and
                          Trillions. Choose what makes most sense for your data.</li>

                        <li><strong>Show Chatter Photos</strong> – Choose whether to display Chatter
                          photos, or not. Table must be grouped by a user or group name field,
                          such as Opportunity Owner.</li>

                        <li><strong>Show Total</strong> – For numeric columns, Display the sum of all rows
                          in the table.</li>

                        <li><strong>Show Subtotal</strong> – Available when tables have at least two
                          groups. Show subtotals of first-level groups.</li>

                        <li><strong>Add Conditional Highlighting</strong> – Highlight values in the table
                          based on breakpoints and colors set in segment ranges. Click each
                          color to customize it.</li>

                        <li><strong>Decimal Places</strong> – Choose how many decimal places appear on
                          numbers. To let Salesforce automatically set how many decimal places
                          appear, select <strong class="uicontrol">Automatic</strong>. To set your own,
                          choose a number from 0 through 5.</li>

                        <li><strong>Max Values Displayed</strong> – Specify how many groups display in the
                          table.</li>

                        <li><strong>Title</strong> – Give the table a title.</li>

                        <li><strong>Subtitle</strong> – Give the table a subtitle.</li>

                        <li><strong>Footer</strong> – Give the table a footer.</li>

                        <li><strong>Component
                            Theme</strong> – Choose a <strong class="uicontrol">Light</strong>
                          or a <strong class="uicontrol">Dark</strong> theme. Customize chart colors from
                          the dashboard properties menu. Individual widgets support unique
                          themes, but colors are only customizable from the dashboard properties
                          menu.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p style="margin-bottom:0;">Rich Text</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p style="margin-bottom:0;">Use text widgets to help viewers navigate and understand your
                        dashboards. Add section titles, provide annotations for charts and
                        tables, and include narrative text for background and context.</p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Rich text controls</strong> – Set the font color, size, treatment, and
                          alignment.</li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
              <tr class="">
                <td data-label="Widget" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e196 ">
                  <p style="margin-bottom:0;">Images</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45009e199 ">
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Use</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <p style="margin-bottom:0;">Spice up your dashboards with images and animated gifs. Add logos for
                        instant recognition, arrows that draw the viewer’s eye to key elements,
                        and flow diagrams for greater insight.</p>
                    </dd>


                    <dt style="font-weight:bold;padding-top:.25rem;">Properties</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                      <ul style="margin-bottom:0;">
                        <li><strong>Scale</strong> – Choose how to scale the image. Original maintains the
                          image’s original size. Stretch adjusts the dimensions to match the
                          widget’s aspect ratio. Fit width resizes the image to fit the widget’s
                          width without modifying the aspect ratio. If the uploaded image is
                          smaller than the widget area, Tile fills the widget with multiple
                          copies of the image.</li>

                        <li><strong class="uicontrol">Tooltip</strong> - Enter text that briefly describes the
                          image to the user.</li>

                        <li>
                          <p><strong class="uicontrol">Alternate text</strong> - For accessibility, enter
                            text that describes the image for a screen reader.</p>
                        </li>

                      </ul>
                    </dd>

                  </dl>
                </td>

              </tr>
            </tbody>
          </table>

- **[Dynamic Gauge Charts in Lightning Experience Dashboards](https://help.salesforce.com/s/articleView?id=analytics.dashboards_lex_chart_gauge.htm&release=264.0.0&type=5)**  
    A gauge chart shows how close you are to reaching a goal or target. The chart target is the maximum value in the chart. The chart measure is the current status or performance, as indicated by the pointer. The segment ranges green, yellow, and red correspond to excellent, fair, and poor performance.