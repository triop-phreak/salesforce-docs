---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e66020c8ed675b07159d059329f360de42b3a37b009f4ecd2a342f1e68bddb5
title: Omni-Channel Metrics Available in Live Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_cc_live_card_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_live_card_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75bc7a13fa9b7b6630f79e4bb5100d02f63d7505b67ca35e6841e837268872a6
description: Omni-Channel metric options for Live Card Lightning App Builder component.
products:
  - Service Cloud
release: "264"
---
# Omni-Channel Metrics Available in Live Card

Omni-Channel metric options for Live Card Lightning App Builder component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Available Metrics

Administrators can configure the following properties when setting up Live Cards in the Lightning App Builder.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28261e63">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28261e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Handle Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Time that service reps spent on work items that are now completed. Duration from when a work item is assigned to a service representative until it is completed.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Active Work Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Time a service representative actively spends working on a work item. Time is only tracked when the item is open and in focus in the representative's console.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">After Conversation Work Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Time spent on <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_after_conversation_work_time.htm&amp;language=en_US" target="_blank">after-conversation work (ACW)</a> after a call
              or messaging session is complete.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Speed to Answer</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Time from when the work item was requested until a service rep accepted it.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Active Work Volume</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">
              <p>Current count of work items actively in progress. </p>
              <ul>
                <li><strong>Assigned:</strong> Work items that have been routed to a service rep but not yet
                  opened.</li>

                <li><strong>Open:</strong> Work items that service reps have opened and are actively working
                  on.</li>

                <li><strong>Paused:</strong> Work items that are in paused status.</li>

                <li><strong>ACW (After Conversation Work):</strong> Work items in wrap-up mode after the
                  main interaction has ended but before the work item record is closed. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Completed Work Volume</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">
              <p>Count of work items completed over time. </p>
              <ul>
                <li><strong>Canceled:</strong> Work items that were canceled before a service rep could
                  accept them; for example, the customer ends a chat before the service rep
                  accepts the work item.</li>

                <li><strong>Closed:</strong> Work items that were completed and closed by the service
                  rep.</li>

                <li><strong>Declined:</strong> Work items that service reps declined.</li>

                <li><strong>Declined (Push Timeout):</strong> Work items that were automatically declined
                  because the service rep didn't accept them within the push timeout window. If
                  set, a push timeout reassigns work when it's not accepted in the specified
                  time.</li>

                <li><strong>Transferred:</strong> Work items that were transferred to another queue, skill,
                  or service rep before completion.</li>

                <li><strong>Unavailable:</strong> Work items for which the assigned service rep became
                  unavailable; for example, the service rep logged out before the work item was
                  accepted or declined.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Raised Flag</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Total count of flags raised on work items for supervisor attention or escalation.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Capacity</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">
              <p>Service representative capacity. </p>
              <ul>
                <li><strong>Total:</strong> The primary capacity configured for the service reps across all
                  work types.</li>

                <li><strong>Used:</strong> The portion of the service reps' primary capacity currently
                  occupied by active work items.</li>

                <li><strong>Available:</strong> The remaining primary capacity the service rep has to take
                  on new work items.</li>

                <li><strong>Total Interruptible:</strong> The total capacity configured specifically for
                  interruptible work items.</li>

                <li><strong>Used Interruptible:</strong> The portion of interruptible capacity currently
                  occupied by active interruptible work items.</li>

                <li><strong>Available Interruptible:</strong> The remaining interruptible capacity the
                  service rep has to take on new interruptible work items. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Capacity Percentage</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Service representative capacity utilization as a percentage used, and available capacity as a percentage of total.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Rep Capacity Status</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">
              <p>Shows the current count of service reps with each status. </p>
              <ul>
                <li><strong>At Capacity:</strong> Service reps are online but are at full capacity so they
                  aren't assigned more work.</li>

                <li><strong>Online:</strong> Service reps are online, but not necessarily available with
                  spare capacity to accept new work items.</li>

                <li><strong>Busy:</strong> Service reps are logged into Omni-Channel but have Busy status,
                  so aren't assigned any new work.</li>

                <li><strong>Idle:</strong> Service reps are available but don't have any active work
                  items.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Wait Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">Time work items have been in the backlog, from when they entered the queue
              until they're accepted by a service rep.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e63 "><samp class="parmname">Presence Status</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28261e66 ">The number of service reps in each presence status.</td>

          </tr>
        </tbody>
      </table>

## Timeframe Options

 
| Timeframe | Description |
| --- | --- |
| Current | Real-time snapshot of current values |
| Last 15 Minutes | Data from the last 15 minutes with 1-minute buckets |
| Last Hour | Data from the last hour with 5-minute buckets |
| Last 8 Hours | Data from the last 8 hours with 30-minute buckets |
| Last 24 Hours | Data from the last 24 hours with 1-hour buckets |

## Visualization Types

 
| visualization Type | Description |
| --- | --- |
| Value | Single numeric value display |
| Timeseries Chart | Time-series line chart |
| Multi-Timeseries Chart | Time-series chart with multiple lines for dimensional comparison |
| Bar Chart | Horizontal or vertical bar chart for dimensional breakdown |
| Stacked Bar Chart | Stacked bar chart showing dimensional breakdown with sub-categories stacked within each bar |
| Donut Chart | Donut chart for dimensional breakdown |

## Comparison Types

 
| Comparison Type | Description |
| --- | --- |
| Period vs Period | Compare the current time period against the previous equivalent period (for example, this hour vs last hour) |
| Human vs AI | Compare performance metrics between human service representatives and AI agents |

## Calculation Types

 
| Calculation Type | Description |
| --- | --- |
| Average | Mean value across all data points |
| Longest | Maximum value (longest time) |
| Count | Total count of items |