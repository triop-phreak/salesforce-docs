---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc268d2f9f3866433049d1639290ad315a90972bec6e41f696eea1e99e37bd82
title: Health | Get Clinical Skills for Home Healthcare Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_hc_get_clinical_skills_for_home_healthcare_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_clinical_skills_for_home_healthcare_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e421035c35ef92598515b18fbab44fca41aa45dafcd1a74c38abbe75d8c7010a
description: Gets the clinical skills required for a care resource to perform a home healthcare visit in addition to the patient's account service preference skills and default work type skills.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Health | Get Clinical Skills for Home Healthcare Visits

Gets the clinical skills required for a care resource to perform a home healthcare visit in addition to the patient's account service preference skills and default work type skills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Health add-on or included in Agentforce 1 Health Edition. Requires each user to have the Agentforce for Health add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89655e66">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89655e66 ">To execute actions for Home Health:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89655e66 ">
            <p>Context Service Runtime</p>
            <p>AND</p>
            <p>Data Cloud User</p>
            <p>AND</p>
            <p>Health Cloud Foundation</p>
            <p>AND</p>
            <p>Home Health Assistive Agent</p>
            <p>AND</p>
            <p>Manage Home Health</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Prompt Template User</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d89655e66 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;language=en_US&amp;type=5" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetClnclSkillsHmVst</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">GetClnclSkillsHmVst</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce.htm&amp;language=en_US&amp;type=5" target="_blank">Agentforce for Home Health</a></td></tr></tbody></table>