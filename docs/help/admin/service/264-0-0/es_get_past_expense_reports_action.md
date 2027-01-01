---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d8c5f5769b0dc07e0b30c93a4a7e40809d02cd5f1d894c8a393b56745cece1c
title: Get Past Expense Reports Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_get_past_expense_reports_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_get_past_expense_reports_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b45202d7cf3c09a84d28b27a57cb07fc2c623b3ff6822c8241193ea92ce3d3c0
description: Employees use this action to get past expense reports.
products:
  - Service Cloud
release: "264"
---
# Get Past Expense Reports Action

Employees use this action to get past expense reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d187050e55">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187050e58">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187050e55 ">To build and manage Service Agents:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d187050e58 ">
            <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Action Details

To use this action, customize it according to your business’s security standards. We recommend configuring your agent to confirm the requester's identity before completing this action on their behalf. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">GetPastExpenseReports</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Get Past Expense Reports</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">NA</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Past expense reports</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
        </tbody>
      </table>