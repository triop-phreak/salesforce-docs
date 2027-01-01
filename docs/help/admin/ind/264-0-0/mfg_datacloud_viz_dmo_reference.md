---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3112affae5c96ecba78bbf4187e52a8410640697271e755e05766a4522d062
title: Visualization of Metrics in Data Model Objects in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_dmo_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_dmo_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d37d9649cac1d58e2e0d39afb8910f62b3470b0d5854aca9f0cffb30a4ea6ba4
description: The DataCloudVisualizationParentCard flexcard shows up to six metrics and a line chart based on data stored in data model objects. Use the flexcard to track and visualize critical metrics related to asset, asset operation, asset operator, account, or any other part of your business. Add the flexcard to the desired record page. Then, specify the visualization source, metric properties, and line chart properties. For example, you can add the flexcard on the Asset page, and specify Asset Operation Operator Performance as the data model object that’s the source of the visualization. Then, you can configure the card properties to monitor metrics such as the mobile phone usage of the operator, whether the asset was idle during an operation, and the operating style of the operator.
products:
  - Manufacturing
release: "264"
---
# Visualization of Metrics in Data Model Objects in Manufacturing Cloud

The DataCloudVisualizationParentCard flexcard shows up to six metrics and a line chart based on data stored in data model objects. Use the flexcard to track and visualize critical metrics related to asset, asset operation, asset operator, account, or any other part of your business. Add the flexcard to the desired record page. Then, specify the visualization source, metric properties, and line chart properties. For example, you can add the flexcard on the Asset page, and specify Asset Operation Operator Performance as the data model object that’s the source of the visualization. Then, you can configure the card properties to monitor metrics such as the mobile phone usage of the operator, whether the asset was idle during an operation, and the operating style of the operator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

You can specify these properties in the Lightning App Builder for the metrics and line chart that appear on the card.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105429e75">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105429e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d105429e75 d105429e78 ">General Properties</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Visualization Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of the data model object that’s the source of the visualizations.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Time Filter Source Field </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on the data model object. This field stores the time value to
              filter data.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Default Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">
              <p>The default duration of the time filter. Enter one of these values.</p><a name="mfg_datacloud_viz_dmo_reference__ul_mwj_ht5_tbc"><!-- --></a>
              <ul id="mfg_datacloud_viz_dmo_reference__ul_mwj_ht5_tbc">
                <li>15 Minutes</li>
                <li>30 Minutes</li>
                <li>40 Minutes</li>
                <li>45 Minutes</li>
                <li>50 Minutes</li>
                <li>1 Hour</li>
                <li>3 Hours</li>
                <li>6 Hours</li>
                <li>9 Hours</li>
                <li>12 Hours</li>
                <li>1 Day</li>
                <li>7 Days</li>
                <li>14 Days</li>
                <li>15 Days</li>
                <li>30 Days</li>
                <li>Last Month</li>
                <li>Custom Dates (Enter start and end dates to get data for a range)</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d105429e75 d105429e78 ">Metric Properties</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Metric Display Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The name to display on the metric card.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Metric Source Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on a data model object. This field is the source for the
              metric.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Metric Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on a data model object. This field is the source of the unit
              of measure for the metric.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Metric Aggregation Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">
              <p>Enter one of these values</p><a name="mfg_datacloud_viz_dmo_reference__ul_nwj_ht5_tbc"><!-- --></a>
              <ul id="mfg_datacloud_viz_dmo_reference__ul_nwj_ht5_tbc">
                <li>Max</li>
                <li>Min</li>
                <li>Latest</li>
                <li>Count</li>
                <li>Avg</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Metric Section Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">Name of the section where the metric appears.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d105429e75 d105429e78 ">Line Chart Properties</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 "> X-Axis Display Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The name of the X-axis that’s displayed on the line chart.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">X-Axis Source Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on a data model object. This field is the source for the
              X-axis of the line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">X-Axis Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on a data model object. This field is the unit of measure for
              the X-axis of the line chart.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Y-Axis Display Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The name of the Y-axis that’s displayed on the line chart.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Y-Axis Source Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on a data model object. This field is the source for the
              Y-axis of the line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Y-Axis Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">The API name of a field on a data model object. This field is the unit of measure for
              the Y-axis of the line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e75 ">Add Line Chart to Section</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e78 ">Name of the section where the line chart appears.</td>

          </tr>
        </tbody>
      </table>