---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39d6e17419b8d782f72aacf1f3112435da5f5be90fd004b76c9657329090237e
title: "Subagent: Patient Healthcare Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_topic_patient_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_patient_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 070a771ff429044feae28dbfb617203e7b9d6f6d3d050e47182270c2758d5289
description: The Patient Healthcare Management subagent summarizes patient medical information and healthcare history and offers recommendations on healthcare services based on data libraries.
products:
  - Health
release: "264"
---
# Subagent: Patient Healthcare Management

The Patient Healthcare Management subagent summarizes patient medical information and healthcare history and offers recommendations on healthcare services based on data libraries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PatientHealthcareManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record by Name</a></p>
              <p>*<a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&amp;language=en_US&amp;type=5" target="_blank">Answer Questions with Knowledge</a></p>
              <p style="margin-bottom:0;">*<a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Patient Healthcare Details</a></p>
            </td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances Classified to This Subagent

- "Summarize the healthcare details of this patient"
- "Get recommendations for patient healthcare"

#### See Also

- [_Salesforce Help_: Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_agentforce_patient_healthcare.htm&type=5&language=en_US)
- [_Salesforce Help_: Summarize Patient Healthcare Details Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&type=5&language=en_US)