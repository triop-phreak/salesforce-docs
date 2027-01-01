---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bf355b0726dc24d820ad2a2108b9d472b5b5f23a59f78c220c9d8c52e7ca46c
title: Point of No Return State Propagation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_point_of_no_return_state_propagation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_point_of_no_return_state_propagation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61dcf6e210143a2acde7cfc4b250e7af8167622da17d985b08252906e58b55ff
description: After an order item reaches Point of No Return (PONR), you can’t cancel or amend the order. When a PONR-marked fulfillment step transitions to an In Progress status, the PONR state change applies to the related commercial and technical products within the bundle, depending on the product type.
products:
  - Revenue Cloud
release: "264"
---
# Point of No Return State Propagation

After an order item reaches Point of No Return (PONR), you can’t cancel or amend the order. When a PONR-marked fulfillment step transitions to an In Progress status, the PONR state change applies to the related commercial and technical products within the bundle, depending on the product type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Dynamic Revenue Orchestrator is enabled</td></tr></tbody></table>

Here’s how the PONR state propagates to the associated items within the product bundle.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e75">Product Item type in PONR state</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e78">Propagates PONR State to Product Item type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Item type in PONR state" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e75 ">Commercial product parent item</td>

            <td data-label="Propagates PONR State to Product Item type" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e78 ">All commercial product child items</td>

          </tr>
          <tr class="">
            <td data-label="Product Item type in PONR state" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e75 ">Commercial product child item</td>

            <td data-label="Propagates PONR State to Product Item type" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e78 ">Commercial product parent item</td>

          </tr>
          <tr class="">
            <td data-label="Product Item type in PONR state" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e75 ">Technical product parent item</td>

            <td data-label="Propagates PONR State to Product Item type" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e78 "><a name="dro_point_of_no_return_state_propagation__ul_vfc_dh3_t2c"><!-- --></a>
              <ul id="dro_point_of_no_return_state_propagation__ul_vfc_dh3_t2c">
                <li>All technical product child items</li>

                <li>All commercial product items associated directly as well as through technical child
                  items</li>

                <li>Technical product parent item</li>

                <li>All commercial product items associated directly as well as through the technical
                  product parent item</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Step Status Changes from Supplemental Actions

Here’s how step statuses change when supplemental actions are applied to in-flight orders.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e153">New Supplemental Action applied to supplemental order</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e156">status for applying the action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e159">change in step status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Supplemental Action applied to supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e153 ">Add</td>

            <td data-label="status for applying the action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e156 ">Pending</td>

            <td data-label="change in step status" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e159 ">—</td>

          </tr>
          <tr class="">
            <td data-label="New Supplemental Action applied to supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e153 ">Amend</td>

            <td data-label="status for applying the action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e156 ">
              <p>Pending</p>
              <p>Completed</p>
              <p>Skipped</p>
              <p>Scheduled</p>
              <p>Failed (applies only to
                the Callout and Autotask steps)</p>
              <p style="margin-bottom:0;">Fatally Failed (applies only to the Callout and
                Autotask steps)</p>
            </td>

            <td data-label="change in step status" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e159 ">
              <p>—</p>
              <p>Amended</p>
              <p>—</p>
              <p>Pending</p>
              <p>Failed</p>
              <p style="margin-bottom:0;">Fatally Failed</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Supplemental Action applied to supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e153 ">Cancel</td>

            <td data-label="status for applying the action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e156 ">
              <p>Pending</p>
              <p>Completed</p>
              <p>Scheduled</p>
              <p>Skipped</p>
              <p>Failed (applies only to
                the Callout and Autotask steps)</p>
              <p>Fatally Failed (applies only to the Callout and
                Autotask steps)</p>
              <p style="margin-bottom:0;">Canceled</p>
            </td>

            <td data-label="change in step status" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e159 ">
              <p>Discarded</p>
              <p>Canceled</p>
              <p>Discarded</p>
              <p>Discarded</p>
              <p>Discarded (applies
                only to the Callout and Autotask steps)</p>
              <p>Discarded (applies only to the Callout and
                Autotask steps)</p>
              <p style="margin-bottom:0;">No change (All compensation steps)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Supplemental Action applied to supplemental order" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e153 ">No Change</td>

            <td data-label="status for applying the action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e156 ">
              <p>Pending</p>
              <p>Scheduled</p>
              <p>Completed</p>
              <p>Failed</p>
              <p>Fatally Failed</p>
              <p>Skipped</p>
              <p>Amended</p>
              <p style="margin-bottom:0;">Canceled</p>
            </td>

            <td data-label="change in step status" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e159 ">
              <p>—</p>
              <p>—</p>
              <p>—</p>
              <p>—</p>
              <p>—</p>
              <p>—</p>
              <p>No change (All compensation
                steps)</p>
              <p style="margin-bottom:0;">No change (All compensation steps)</p>
            </td>

          </tr>
        </tbody>
      </table>

## Actions Not Applicable to Step Statuses

Here are the actions that aren’t applied to the steps that are in these statuses:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e326">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127883e329">Step statuses when the action isn't applied</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e326 ">Amend</td>

            <td data-label="Step statuses when the action isn't applied" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e329 ">Ready, In Progress, Failed, Fatally Failed, Amended, Discarded, and Canceled</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e326 ">No Change</td>

            <td data-label="Step statuses when the action isn't applied" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e329 ">Ready, In Progress, Amended, Discarded, and Canceled</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e326 ">Cancel</td>

            <td data-label="Step statuses when the action isn't applied" class="slds-cell-wrap" style="vertical-align:top;" headers="d127883e329 ">
              <p>Ready, In Progress, Amended, Discarded, Canceled, Failed, and Fatally Failed</p>
              <p style="margin-bottom:0;">Failed
                and Fatally Failed (applies only to the Callout and Autotask steps)</p>
            </td>

          </tr>
        </tbody>
      </table>