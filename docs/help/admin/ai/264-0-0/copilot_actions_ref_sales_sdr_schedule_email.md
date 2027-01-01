---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c75c250db4b852d1c25198e722bd374c47b0a99cd71f75770401b8170e71735
title: Sales | Lead Nurturing | Schedule Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_sales_sdr_schedule_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_sales_sdr_schedule_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3600094a5080a913c83b641d27de43d376f686b5580fd9d1ecd438377e448869
description: Schedule an email to be sent by the agent at the time specified by the agent settings.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Lead Nurturing | Schedule Email

Schedule an email to be sent by the agent at the time specified by the agent settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197288e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197288e73 ">To use Agentforce SDR</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197288e73 ">Use Agentforce SDR Agent App</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d197288e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">ScheduleEmail</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">scheduleEmail</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.einstein_sdr_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce Lead Nuturing</a></td></tr></tbody></table>

## SDR Agent: Schedule Email

This action schedules an email using information about the Action Cadence Step Tracker Id of the recipient's current cadence step, the email being scheduled, the type of email (intro, nudge, or reply), and whether the lead owner should be copied on the email.

## Considerations

Removing this action will break SDR agent's ability to schedule and send emails to new and updated leads.