---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b9968231ea025d1a76c331e93b4a2c387e66447422bd1c87bff262e7699d7a7
title: Sales | Find Past Collaborators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_find_past_collaborators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_find_past_collaborators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a8c5f3612e4426b04b82d3cd68dcbabb8463c2ec9fac4d8f63637ec66f3fab
description: Leverages insights from Einstein Activity Capture to identify individuals with past collaborative ties, aiding in securing introductions to relevant parties in ongoing or future deals.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Find Past Collaborators

Leverages insights from Einstein Activity Capture to identify individuals with past collaborative ties, aiding in securing introductions to relevant parties in ongoing or future deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on. Requires each user to have the Agentforce or Einstein add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47247e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47247e70 ">To use Find Past Collaborators:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47247e70 ">
              <p>Find Past Collaborators</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Automatic Activity Capture</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47247e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FindPastCollaborators</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Find Past Collaborators</p>
              <p style="margin-bottom:0;">(findPastCollaborators)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
        </tbody>
      </table>

## Considerations

Premium Einstein Activity Capture (EAC) is a required feature for the Find Past Collaborators action to work. The insights from EAC drive the identification of past collaborators.