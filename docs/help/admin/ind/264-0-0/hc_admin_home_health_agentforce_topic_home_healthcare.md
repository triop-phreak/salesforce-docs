---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d8502ca5b7aafd69cf3014eabc8d5075e5f48807a2ecd1d1fb516b839f3b8ac
title: "Subagent: Patient Home Healthcare Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2274e8a8a2898a58fdee34cbd8af23cce8007b78b24988acbff740f4c9886f56
description: The Patient Home Healthcare Management subagent summarizes patient medical information and healthcare history for home healthcare on the Patient Account record page. The subagent extracts home visit requirements, including quotes and benefit information, from voice call transcripts and offers information and recommendations on home healthcare services using Salesforce knowledge articles.
products:
  - Health
release: "264"
---
# Subagent: Patient Home Healthcare Management

The Patient Home Healthcare Management subagent summarizes patient medical information and healthcare history for home healthcare on the Patient Account record page. The subagent extracts home visit requirements, including quotes and benefit information, from voice call transcripts and offers information and recommendations on home healthcare services using Salesforce knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, Salesforce Voice, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PatientHomeHealthcareMgmt</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record by Name</a></p>
              <p>*<a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&amp;language=en_US&amp;type=5" target="_blank">Answer Questions with Knowledge</a></p>
              <p>*<a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_extract_homevisit_requirements.htm&amp;language=en_US&amp;type=5" target="_blank">Extract Patient Home Visit
                  Requirements</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US&amp;type=5" target="_blank">Get Record Details</a></p>
              <p style="margin-bottom:0;">*<a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_homehealthcare_details.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Patient Home Healthcare
                  Details</a></p>
            </td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances Classified to This Subagent

- "Summarize the home healthcare details of this patient"
- "Get recommendations for patient home healthcare"
- "Get patient quote and benefit requirements"