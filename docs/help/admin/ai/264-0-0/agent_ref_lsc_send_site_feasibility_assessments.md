---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a87e719f3aeffa9850b3d101d2805f3ab5c07d246333a13f7255ecccd7f10ad7
title: Life Sciences | Send Site Feasibility Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_lsc_send_site_feasibility_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_send_site_feasibility_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f1c9f8d4c9472dad80edb6fac287be1b8368be490b0251a729842b817903596
description: The Send Site Feasibility Assessments action sends the feasibility assessments to the sites using careProgramSiteIds, omniscriptId, and expiryDate as the input.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Life Sciences | Send Site Feasibility Assessments

The Send Site Feasibility Assessments action sends the feasibility assessments to the sites using careProgramSiteIds, omniscriptId, and expiryDate as the input.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud, Agentforce for Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78872e64">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78872e64 ">To use Life Sciences Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78872e64 ">
            <p style="margin-bottom:0;">Healthcloud Starter</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78872e64 ">To use Site Management:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78872e64 ">
            <p>Healthcloud Starter</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Study Manager for Site Management</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d78872e64 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SendSiteFeasibilityAses</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">blk_assmt_envlp_snd_eml</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management.htm&amp;language=en_US" target="_blank">Site Management</a></td></tr></tbody></table>