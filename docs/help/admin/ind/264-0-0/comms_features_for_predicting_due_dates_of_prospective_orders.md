---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37a1417da7c05238517d504cf06a0b17c098ffcf8d2226eb45775c3f00d59327
title: Features for Predicting Due Dates of Prospective Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_features_for_predicting_due_dates_of_prospective_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_features_for_predicting_due_dates_of_prospective_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcabe72e7b1eb6ad385b94f7be9bd2abf06057f81a344430a6690620e9c64c2d
description: The Einstein Discovery model that generates predictions about due dates of prospective order line items uses these features.
products:
  - Communications
release: "264"
---
# Features for Predicting Due Dates of Prospective Orders

The Einstein Discovery model that generates predictions about due dates of prospective order line items uses these features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19641e42">Feature Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19641e45">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19641e48">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19641e51">Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d19641e42 ">Order features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Day of Week</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Day of the week that the order’s start date falls on. This value is calculated based on the Order Start Date value.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d19641e51 ">Calculated fields</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Month of Year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Month of the year that the order’s start date falls in. This value is calculated based on the Order Start Date value.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Week of Year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Week of the year that the order’s start date falls in. This value is calculated based on the Order Start Date value. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Serviceability Checked</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Indicates availability of the service requested by a customer.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e42 ">Product feature</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Product Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Name of the product associated with the order.</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e51 ">Product object</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19641e42 ">Quote Line Item features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Premise Ownership</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Indicates whether the customer owns the premise corresponding to the shipping address.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19641e51 ">External Quote Line Item data</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Wiring Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Hardware required to ensure connectivity, such as fiber optic cable between a residence and the nearest connection hub.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d19641e42 ">Quote Member features</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Address Validation Result</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Indicates the validity of a shipping address and whether the service provider can fulfill orders at this address.</td>

            <td data-label="Source" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d19641e51 ">Quote Member object</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">The city of the shipping address.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Postal Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">The postal code of the shipping address.</td>

          </tr>
          <tr class="">
            <td data-label="Feature Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e42 ">Target variable</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e45 ">Number of Hours</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e48 ">Number of hours between an order’s activation time and the first instance of a related orchestration task being marked Ready. This target variable is used by the Einstein Discovery model to generate predictions.</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d19641e51 ">Predefined</td>

          </tr>
        </tbody>
      </table>