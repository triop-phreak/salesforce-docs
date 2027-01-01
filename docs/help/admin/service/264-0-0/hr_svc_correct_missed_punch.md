---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fda2053c2eafd990f20b201fe9c6c56c9cd55071a58f65fbe687895c2dd9a178
title: Correct Missed Punch Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_correct_missed_punch.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_correct_missed_punch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0b091bb63555417f7e40dddd9de056b8efa701e251050483d72fd0a86f7638f
description: Files a missed punch or timesheet anomaly correction as a case through Unified Catalog. Use when the employee wants to correct a missed punch, late arrival, early departure, or missed meal break, or to log a new entry they forgot to punch.
products:
  - Service Cloud
release: "264"
---
# Correct Missed Punch Action

Files a missed punch or timesheet anomaly correction as a case through Unified Catalog. Use when the employee wants to correct a missed punch, late arrival, early departure, or missed meal break, or to log a new entry they forgot to punch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d79499e55">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79499e58">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79499e55 ">To build and manage Service Agents:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d79499e58 ">
            <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Action Details

To use this action, customize it according to your business’s security standards. We recommend configuring your agent to confirm the requester's identity before completing this action on their behalf. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CorrectMissedPunch</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Correct Missed Punch</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Issue Type, Shift Date, Requested Start Time, Requested End Time, Requested Meal Break, Comments, Service Process Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Status Message, Case Number</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Examples of Utterances that Trigger This Action

- "I forgot to clock in this morning, fix my punch."
- "Correct my missed meal break for yesterday."
- "Log the hours I forgot to punch on Tuesday."