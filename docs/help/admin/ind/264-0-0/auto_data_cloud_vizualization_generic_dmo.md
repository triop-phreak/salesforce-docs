---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 999447764f839f50cdf2a5beea5e24d8905a29e7197a5e55e2540a7f1a84b33d
title: Show Key Performance Metrics Of Your Choice on an Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_vizualization_generic_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_vizualization_generic_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e84b5e622e8fcc526d6b466b8d2aa3c25a758142eaee63f7e06b7db043691330
description: Sales managers and service managers at Neo Motors can track key metrics from the Driver Performance Summary data model object on an Account page in the Automotive app.
products:
  - Automotive
release: "264"
---
# Show Key Performance Metrics Of Your Choice on an Account Page

Sales managers and service managers at Neo Motors can track key metrics from the Driver Performance Summary data model object on an Account page in the Automotive app.

## Scenario

The admin at Neo Motors wants the team to view the metrics related to various aspects of a driver’s performance directly on an Account record. The Driver Performance Summary data model object stores the vehicle’s telematics data that tracks the count of violations, number of braking events, and total fuel consumption. The admin specifies the effective date range in the data model object as monthly so that the team can capture the monthly data for these metrics. The data model object also captures the distance traveled by the driver each month. The sales and service managers also want to see this metric on the Account page depicted on a line chart so that they can trace the distance over all days of the month.

Here’s how these metrics help sales and service managers take data-driven decisions.

- Count of violations: Sales managers can craft better incentives and discount rates for subscriptions and products if a driver has a low violation count.
- Braking events: A vehicle’s sensor sends data to Data Cloud when there’s harsh braking by the driver. If the number is high, finance managers can modify the lease terms to penalize the driver.
- Fuel consumption: Service managers can create cases to further investigate the health of a vehicle if the fuel consumption pattern is erratic for a vehicle.
- Distance traveled: Service managers create milestones for a vehicle when they cross specific distance thresholds, such as 10,000 miles.

## Understand the Properties of the Card

The admin can specify these properties in the Lightning App Builder for the metrics and line chart on the card.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55751e71">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55751e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55751e71 d55751e74 ">General Properties</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Visualization Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of the data model object that’s the source of the visualizations.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Time Filter Source Field </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on the data model object that stores the time value to filter
              data. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Default Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">
              <p>The default duration of the time filter. Enter one of these values.</p>
              <ul>
                <li>15 minutes</li>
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
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55751e71 d55751e74 ">Metric Properties</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Metric Display Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The name that’s shown on the metric card.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Metric Source Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on a data model object that’s the source for the metric.
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Metric Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on a data model object that’s the unit of measure for the
              metric.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Metric Aggregation Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">
              <p>Enter one of these values.</p>
              <ul>
                <li>Max</li>
                <li>Min</li>
                <li>Latest</li>
                <li>Count</li>
                <li>Avg</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Metric Section Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">Name of the section where the metric appears.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55751e71 d55751e74 ">Line Chart Properties</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 "> X-Axis Display Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The name of the X-axis that’s shown on the line chart.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">X-Axis Source Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on a data model object that’s the source for the X-axis of the
              line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">X-Axis Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on a data model object that’s the unit of measure for the
              X-axis of the line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Y-Axis Display Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The name of the Y-axis that’s shown on the line chart.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Y-Axis Source Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on a data model object that’s the source for the Y-axis of the
              line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Y-Axis Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">The API name of a field on a data model object that’s the unit of measure for the
              Y-axis of the line chart. </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e71 ">Add Line Chart to Section</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55751e74 ">Name of the section where the line chart appears.</td>

          </tr>
        </tbody>
      </table>

## Review the Card Configuration

To help sales and service managers view the required metrics and the line chart, the admin must add the DataCloudVisualizationParentCard flexcard to the Vehicle record page, and specify the card properties.

The admin edits the Account record page to open the Lightning App Builder. They drag the Flexcard component to the page and select the DataCloudVisualizationParentCard flexcard. They specify these properties before they save and activate the changes.

 
| Field | Value |
| --- | --- |
| Visualization Source | ssot\_\_DriverPerformanceSummary\_\_dlm |
| Time Filter Source Field | Created\_Date\_\_c |
| Metric 1 Display Name | Violations |
| Metric 1 Source Field | ssot\_\_ViolationCount\_\_c |
| Metric 1 Unit of Measure | Leave it blank |
| Metric 1 Aggregation Type | Count |
| Metric 1 Section Name | Driver Performance |
| Metric 2 Display Name | Brake Events |
| Metric 2 Source Field | ssot\_\_BrakeEventCount\_\_c |
| Metric 2 Unit of Measure | Leave it blank |
| Metric 2 Aggregation Type | Count |
| Metric 2 Section Name | Driver Performance |
| Metric 3 Display Name | Fuel Consumption |
| Metric 3 Source Field | ssot\_\_FuelConsumedNumber\_\_c |
| Metric 3 Unit of Measure | ssot\_\_FuelConsumedUomId\_\_c |
| Metric 3 Aggregation Type | Max |
| Metric 3 Section Name | Vehicle Trends |
| X-Axis Display Name | Time |
| X-Axis Source Field | Time\_\_c |
| X-Axis Unit of Measure | Time\_UOM\_\_c |
| Y-Axis Display Name | Distance |
| Y-Axis Source Field | ssot\_\_DistanceTravelledNumber\_\_c |
| Y-Axis Unit of Measure | ssot\_\_DistanceTravelledUomId\_\_c |
| Add Line Chart to Section | Vehicle Trends |
| Default Duration | 30 Days |