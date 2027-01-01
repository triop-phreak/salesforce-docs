---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3755d47fa34b4f6ab7516ed1f84dc2113031587282f981d2ff353c3b37bcca2
title: Display Child Work Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_display_child_work_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_display_child_work_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310d7e8f999f8a3aea46ad936b7a12fd38f2889f07b72396e2403831a17a0614
description: Streamlines the work estimation process by allowing you to find and import line items from existing work orders directly into a quote.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Display Child Work Orders

Streamlines the work estimation process by allowing you to find and import line items from existing work orders directly into a quote.

## Input Fields

These are the parameters used to configure the source records, UI display, and event tracking.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID (mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID for which the work sources and Quote Line Items will be added from the child work order selection.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component should show spinners during fetching of data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Order ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID from which this LWC or the related flow is triggered or launched.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Valid Work Order Statuses</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the work order status such as New, Draft, or In Progress, separated by a comma without any space.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID to track the events produced and consumed during LMS.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition that are dispatched in response to either user interactions or data-fetching errors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoastOperation Type: graphql error, Operation Status: false)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers if an error occurs when fetching these data:</p>
              <ul>
                <li>QLIs under work source and quote </li>

                <li>QLIs under work source and quote</li>

                <li>Child or sibling work orders for the work order from which the flow is launched</li>

                <li>Work type group members for the required work types</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">urlnavigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select the work order number hyperlink, with the
              corresponding record ID.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">workordercancel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event riggers when you select the delete option with the corresponding work order
              record ID and work order number.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">workorderselection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers if there is any change in work orders checkbox selections along
              with the preselected QLI records.</td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

None