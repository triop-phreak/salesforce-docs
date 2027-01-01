---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e974b8301e2b49d5790076720d8e372ef77611a007819952c40abd6e5985422
title: Real-Time Data Graph Record Change Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_custom_real_time_data_graph_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_custom_real_time_data_graph_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 853739ef41547b2ae57ae2ec9306f79249a3f3a7a541251046de308d228a1aa6
description: Run the automation event-triggered flow when a real-time data graph data model object (DMO) or calculated insight object (CIO) is changed and meets the specified conditions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Real-Time Data Graph Record Change Automation Event

Run the automation event-triggered flow when a real-time data graph data model object (DMO) or calculated insight object (CIO) is changed and meets the specified conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Choose a Trigger Object

Choose the data graph and the object that triggers the flow.

 
| Field | Description |
| --- | --- |
| **Data Graph** | Select the Data 360 data graph that has the DMO or CIO that triggers the flow. |
| **Object** | Select the DMO or CIO in the data graph that triggers the flow. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note When you configure an Event-Triggered Flow with a Real-Time Data Graph (RTDG) and select a Calculated Insight Object (CIO) or Segment Membership as the primary object, the flow runs when the CIO output within the data graph meets the configured entry conditions. In subsequent flow elements, CIO fields from the data graph remain accessible through the $Record global variable and the data graph resource picker. However, when a CIO or Segment Membership is the primary object, the flow doesn't support the $Event global variable.

## Specify the Trigger Conditions

Add one or more conditions by using fields from the DMO or CIO that you selected.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149710e152">Field </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149710e155">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e152 ">
              <strong class="uicontrol">Condition Requirements</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e155 ">
              <p>Select the logic that evaluates conditions. </p><a name="automate_flow_ref_event_custom_real_time_data_graph_event__ul_ik1_dsn_ldc"><!-- --></a>
              <ul id="automate_flow_ref_event_custom_real_time_data_graph_event__ul_ik1_dsn_ldc">
                <li>To include values that meet all the specified criteria, select <strong class="uicontrol">All
                    Conditions Are Met</strong>. </li>

                <li> To include values that meet any of the specified criteria, select <strong class="uicontrol">Any
                    Condition Is Met</strong>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e152 "><strong class="uicontrol">Field</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e155 ">The field on the trigger object that's evaluated by this condition.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e152 "><strong class="uicontrol">Operator</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e155 ">The available operators depend on the data type of the specified trigger object
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e152 "><strong class="uicontrol">Value</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e155 ">Enter the field value. Field and Value in the same row must have compatible data
              types.</td>

          </tr>
        </tbody>
      </table>

## Specify When to Trigger the Flow

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149710e239">Field </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149710e242">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e239 ">
              <strong class="uicontrol">When to trigger the flow</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e242 ">
              <p>Select one of these options:</p><a name="automate_flow_ref_event_custom_real_time_data_graph_event__ul_clw_msn_ldc"><!-- --></a>
              <ul id="automate_flow_ref_event_custom_real_time_data_graph_event__ul_clw_msn_ldc">
                <li>Every time conditions are met</li>

                <li>Only the first time conditions are met</li>

                <li>Every time the conditions evaluate from false to true</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e239 "><strong class="uicontrol">Only after the user exits the flow</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149710e242 ">Selecting this checkbox prevents a user from starting the flow again before completing
              the previous run.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&release=264.0.0&type=5 "Configure triggers to process records when events occur in integrated applications.")