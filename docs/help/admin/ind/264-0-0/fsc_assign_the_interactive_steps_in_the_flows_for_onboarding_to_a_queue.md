---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cce538653bc5f50c9f9188ba542a95c65fc11db89d3fe47e7fb5c890c3a5219
title: Assign the Interactive Steps in the Flows for Onboarding to a Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_assign_the_interactive_steps_in_the_flows_for_onboarding_to_a_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_assign_the_interactive_steps_in_the_flows_for_onboarding_to_a_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6701cc00b1ed2f1a1fdf19e3f442a6a155bf43da498a2f03da9f1fbd5f27d11
description: When the active screen flow associated with the interactive step runs, a record is assigned to the queue.
products:
  - Financial Services
release: "264"
---
# Assign the Interactive Steps in the Flows for Onboarding to a Queue

When the active screen flow associated with the interactive step runs, a record is assigned to the queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232398e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232398e66 ">To open, edit, or create an orchestration in Flow Builder: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232398e66 "> Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232398e66 ">To complete assigned work and resume a paused orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232398e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. From the list of flows, click the flow that has interactive steps.
3. For an interactive step, under Select Someone to Complete the Action, select the assignment type as **Queue**.
4. Under Queue, select the queue you set up for the onboarding process.