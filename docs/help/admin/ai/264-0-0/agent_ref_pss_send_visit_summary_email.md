---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 945a8d47526e1001f7a7e6c013dc6fc6a21a1ec582b2c2fdc6e76cf244448af4
title: Public Sector | Send Visit Summary Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_pss_send_visit_summary_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_pss_send_visit_summary_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66836612536396a87929412efd1f03bab072bbac2d92e69d69c776f3396d5553
description: Sends an email with the visit summary to the recipient, the primary owner, business owner, or responsible party.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Public Sector | Send Visit Summary Email

Sends an email with the visit summary to the recipient, the primary owner, business owner, or responsible party.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Public Sector add-on or included in Public Sector for Agentforce 1 Service Edition. Requires each user to have the Agentforce for Public Sector add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131410e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131410e70 ">To execute actions in the Compliance Management agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131410e70 ">Public Sector Access</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d131410e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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
            <td class="slds-cell-wrap" style="vertical-align:top;">SendVisitSummaryEmail</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Email Inspection Visit Summary</p>
              <p style="margin-bottom:0;">(EmailInspectionVisitSum)</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Compliance Management with Agentforce</td>
          </tr>
        </tbody>
      </table>