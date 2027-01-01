---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fba16034a9154dd68616593d37e026236e8ee52c9544a0643aeada272704a0f
title: Dashboard Component Properties in Accessibility Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_component_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3231c54e2f64b9af4fb698b6493edbc755f677263aeb6fbbec05047ba79d3b49
description: View detailed information about dashboard components.
products:
  - Cross Cloud
release: "264"
---
# Dashboard Component Properties in Accessibility Mode

View detailed information about dashboard components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30076e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e79 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)

Important This topic applies only if you're _not_ using the dashboard builder. Dashboard builder is a drag-and-drop interface for creating and modifying dashboards.

The following settings can vary according to the component type you select.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30076e158">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30076e161">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Component Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">Select vertical or horizontal bar chart, line chart, pie or donut chart, table, metric,
              gauge, Visualforce page, or custom s-control.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Header</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">Enter text to display at the top of the dashboard component.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Footer</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">Enter text to display at the bottom of the dashboard component.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Title</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">Enter a title to identify the dashboard component.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Display Units</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">
              <span id="dashboards_component_properties__DashboardsDisplayUnits"><a name="dashboards_component_properties__DashboardsDisplayUnits"><!-- --></a>Choose a scale for displaying your chart values. For
                table components, this setting applies only to the first column. For best results, choose
                Auto to let Salesforce select appropriate units.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Drill Down to</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">
              <p>
                <span id="dashboards_component_properties__DashboardsDrillDownTo"><a name="dashboards_component_properties__DashboardsDrillDownTo"><!-- --></a>Select what happens when users click a dashboard
                  component:</span>
              </p><a name="dashboards_component_properties__DashboardsDrillDownToOptions"><!-- --></a>
              <ul id="dashboards_component_properties__DashboardsDrillDownToOptions">
                <li>Source Report—Takes the user to the full source report for the dashboard
                  component.</li>

                <li>Filtered Source Report—When users click individual groups, X-axis values, or
                  legend entries, they are taken to the source report filtered by what they clicked.<p>For
                    example, if you had a stacked vertical column chart of opportunities grouped by stage,
                    with months as the X-axis, you could click an individual stage in a bar, a month on the
                    X-axis, or a legend entry for a stage to drill down to the filtered source report. (Not
                    available for gauges, metrics, or tables.)</p>
                </li>

                <li>Record Detail Page—When users click chart or table elements, axis values, or
                  legend entries, they are taken to the detail page for that record. <span id="dashboards_component_properties__DrillToDetailRestrictions"><a name="dashboards_component_properties__DrillToDetailRestrictions"><!-- --></a>You can only choose this option for tables and charts that
                    use a source report grouped by record name, record owner, or feed post. (Not available
                    for gauges or metrics.)</span></li>

                <li>Other URL—Takes the user to the URL that you specify. You can't add URLs that
                  begin with “mailto:” or “javascript:” to dashboard
                  components.</li>

              </ul>
              <p style="margin-bottom:0;">Filtered and record detail page drill-down are disabled for dashboard charts with
                more than 200 values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e158 ">
              <samp class="parmname">Drill Down URL</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30076e161 ">Specify the URL that users go to when they click the dashboard component. Use this
              option to send users to another dashboard, report, record detail page, or other system that
              uses a Web interface.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Modify a Dashboard Component in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboard_builder_component_editor.htm&release=264.0.0&type=5 "A dashboard component is a visual representation of the data in a report. You can change where the component’s data comes from, what the data looks like in the component, and what kind of component it is.")
- [Dashboard Component Types](https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_types.htm&release=264.0.0&type=5 "Dashboard components can be charts, tables, gauges, metrics, or other components that you can create with VisualForce.")