---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e84aa20e18cb73e90d626f7b447a4761c59f3310d407da1b146e1cb60e32a4
title: Features for Predicting Order Delay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_features_for_predicting_order_delay.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_features_for_predicting_order_delay.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c10c45c00cac9971f545a3e989174a3afc3094158cf4ab6da969910031de5f2
description: The Einstein Discovery model that generates predictions about in-progress orders that are at risk of delay uses these features.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Features for Predicting Order Delay

The Einstein Discovery model that generates predictions about in-progress orders that are at risk of delay uses these features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence, CRM for Comms Admin, and Order Management licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43212e74">Feature Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43212e77">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43212e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43212e83">Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d43212e74 ">Orchestration Item features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Current Orchestration Task</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Name of the orchestration task that’s currently in progress.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d43212e83 ">Orchestration Item object</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Current Orchestration Task Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Type of the orchestration task that’s currently in progress.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Number of Completed Tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Number of orchestration tasks that were completed.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Number of Pending Manual Tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Number of orchestration tasks that are pending.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43212e74 ">Orchestration Task features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Current Task Percentage On Track</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Percentage of the in-progress orchestration tasks that are on time.</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e83 ">Calculated field</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Task Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Name of an orchestration task associated with an order. You can include up to 20 orchestration tasks that are most relevant for order fulfillment when creating an app by using the Order Delay Predictions template.</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e83 ">Orchestration Task object</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d43212e74 ">Order features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Allotted Time for the Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Allotted time in hours for the orchestration plans associated with an order.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43212e83 ">Calculated fields</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Order Percentage on Track</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Percentage of orchestration tasks that are completed on time.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Time Elapsed Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Time elapsed in minutes for the orchestration tasks associated with an order.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Customer Premise Equipment Delivery</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Indicates whether any equipment must be delivered to the customer’s premise.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43212e83 ">External Order data</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Premise Ownership</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Indicates whether the customer owns the premise corresponding to the shipping address.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Wiring</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Hardware required to ensure connectivity, such as fiber optic cable between a residence and the nearest connection hub.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Day of Week</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Day of the week that the order’s start date falls on. This value is calculated based on the Order Start Date value.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43212e83 ">Order object</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Month of Year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Month of the year that the order’s start date falls in. This value is calculated based on the Order Start Date value.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43212e74 ">Order Member features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Serviceability Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Indicates availability of the service requested by a customer.</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e83 ">Calculated field</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Address Validation Result</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Indicates the validity of a shipping address and whether the service provider can fulfill orders at this address.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43212e83 ">Order Member object</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Zip Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">The ZIP code of the shipping address.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43212e74 ">Product features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Name of the product.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d43212e83 ">Product object</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Product Family</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Product family associated with a product.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e74 ">Target variable</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e77 ">Delayed Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e80 ">Target variable that’s used by the Einstein Discovery model to generate predictions about in-progress orders that are at risk of delay. This variable is defined when creating an app by using the Order Delay Predictions template.</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d43212e83 ">User-provided</td>

          </tr>
        </tbody>
      </table>