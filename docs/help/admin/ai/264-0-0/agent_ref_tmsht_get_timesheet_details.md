---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 477f7899e51ba48d8c20e3e202e92ad38880a8bcfd13152a600d834df32ab40e
title: Timesheets | Get Timesheet Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_tmsht_get_timesheet_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_tmsht_get_timesheet_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97de7d79af4be62244b8dd4bafcd8c787e4bcfd4cf8aaec0ad304666b3197481
description: Gets the details including the timesheet, timesheet entries, and timesheet validation errors for a date provided by the user.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Timesheets | Get Timesheet Details

Gets the details including the timesheet, timesheet entries, and timesheet validation errors for a date provided by the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Timesheets and Labor Cost Optimization add-on license or included in Agentforce 1 Timesheets and Labor Cost Optimization Edition. Requires each user to have the Agentforce for Timesheets add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74629e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74629e67 ">To enable agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74629e67 ">
            <p>Manage AI Agents AND the admin user permission for the agent type you want to
              create</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74629e67 ">To build and manage agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74629e67 ">
            <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize
              Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74629e67 ">To use agent actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74629e67 ">AI and Agentforce for Timesheets</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">getTimesheetDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Invocable Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get Timesheet Details</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce for Timesheets</td></tr></tbody></table>

## Guidelines and Considerations

This action is a template containing example information. Customize it to your use case.