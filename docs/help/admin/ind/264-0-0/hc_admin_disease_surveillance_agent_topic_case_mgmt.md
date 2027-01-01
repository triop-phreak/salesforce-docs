---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b20f99f47c18aeb4de148738dadceb68d9a6222d4319961d9ddd2b32a4f54c6
title: "Subagent: Disease Surveillance Case Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_agent_topic_case_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_agent_topic_case_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e4803fbf4e909df236ae308e060ca299974529028e3234a0c75df79516e4e1
description: Assists case investigators, case intake specialists, and admin managers in performing key tasks, such as case reporting, assignment, classification, generating public health case and investigation summaries, and managing duplicate cases.
products:
  - Health
release: "264"
---
# Subagent: Disease Surveillance Case Management

Assists case investigators, case intake specialists, and admin managers in performing key tasks, such as case reporting, assignment, classification, generating public health case and investigation summaries, and managing duplicate cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud Add-on license</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DiseaseSurveillanceCaseMgmt</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_classify_cases.htm&amp;type=5&amp;language=en_US" target="_blank">Classify Disease Surveillance Case</a>*</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_case_summary.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Disease Surveillance case</a>*</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_disease_investigation_summary.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Disease Investigation Details</a>*</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_agentforce_for_public_health.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Public Health</a></td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances Classified to This Subagent

- "Classify case number 00001042 based on the lab findings and disease definition."
- "Check case number 00001042 for Dengue in the system and classify the case accordingly."
- "Provide a short case narrative."
- "Create a brief overview of this case.
- "Summarize key interviews, lab results, and field notes from this investigation."
- "Create a summary including case counts, exposure sources, and containment measures."