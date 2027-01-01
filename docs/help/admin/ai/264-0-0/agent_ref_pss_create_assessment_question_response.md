---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44b3c0d3f75a2a0fa348be96cdb6a6794f5fd100394bf9990b3dcb7b0e451ab6
title: Public Sector | Create Assessment Question Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_pss_create_assessment_question_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_pss_create_assessment_question_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84c2afe87d8e85ccd61b674f029c8141174eb19becceb03e017ba547774c3904
description: Creates an assessment question response record for an assessment question by using the response text, and relates the assessment question response to the assessment.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Public Sector | Create Assessment Question Response

Creates an assessment question response record for an assessment question by using the response text, and relates the assessment question response to the assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Public Sector add-on or included in Public Sector for Agentforce 1 Service Edition. Requires each user to have the Agentforce for Public Sector add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18951e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18951e70 ">To use the Create Assessment Question Response action:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18951e70 ">
            <p>Public Sector Access permission set</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Industries Assessment permission set</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18951e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">CreateAsmtQstnResp</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Create Assessment Question Response (pss_agent__CreateAsmtQstnResp-1)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Complaint Resolution with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_complaint_resolution_with_agentforce.htm&language=en_US)