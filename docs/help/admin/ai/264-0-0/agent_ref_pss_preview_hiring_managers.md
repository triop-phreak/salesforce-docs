---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e342bad0833752dd66bd8d230a1fbd5131b8ce055dfa5c7e7ae9809e51dcb749
title: Public Sector | Preview Hiring Managers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_pss_preview_hiring_managers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_pss_preview_hiring_managers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89a8f3d6beee9002af39eda0a785a5c850f7b998028f89f2407f705e3975bfac
description: Previews the hiring managers that are associated with the application form. Before sharing an application form with the hiring managers, always call this action to preview hiring managers who are also application form participants.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Public Sector | Preview Hiring Managers

Previews the hiring managers that are associated with the application form. Before sharing an application form with the hiring managers, always call this action to preview hiring managers who are also application form participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Public Sector add-on or included in Public Sector for Agentforce 1 Service Edition. Requires each user to have the Agentforce for Public Sector add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139561e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139561e70 ">To execute actions in the Recruiter agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139561e70 ">Talent Recruitment Management Specialist Access</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d139561e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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

            <td class="slds-cell-wrap" style="vertical-align:top;">PreviewHiringManagers</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Create Application Form Participant Records
              </p>
              <p style="margin-bottom:0;">(CreateApplnFormParticipants)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Application Screening with Agentforce</td>

          </tr>
        </tbody>
      </table>