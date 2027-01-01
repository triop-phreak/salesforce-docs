---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2879a49d585a19857e0d274a4631f10f8242bb6fe7f8a8ae7633b5a3138a60e
title: Life Sciences | Summarize Patient Response for Benefits Reverification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_summarize_patient_response_for_benefits_reverification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_patient_response_for_benefits_reverification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76b0f6c4c83bfe773429943cf989fbc2bcb181afc69d0530f8ef7b66272ea09c
description: Analyzes the patient's response for benefit reverification email and summarizes the changes to the benefits verification request, including personal, drug, healthcare provider, pharmacy, and insurance details.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Life Sciences | Summarize Patient Response for Benefits Reverification

Analyzes the patient's response for benefit reverification email and summarizes the changes to the benefits verification request, including personal, drug, healthcare provider, pharmacy, and insurance details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d31512e79">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31512e82">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31512e79 ">To run this action:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31512e82 ">
            <p>Manage Pharmacy Benefits Verification permission set </p>
            <p>AND</p>
            <p>Access Patient Support
              Programs as a Program Lead permission set </p>
            <p>AND</p>
            <p>Context Service Runtime permission set
            </p>
            <p>AND</p>
            <p>Access Patient Support Programs using Einstein permission set </p>
            <p>AND</p>
            <p>Prompt
              Template User permission set </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;"> Health Cloud Starter permission set (for Life
              Sciences Cloud) or Health Cloud Foundation permission set (for Health Cloud)</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d31512e79 d31512e82 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SummarizePtntRespForBenReVerf</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Summarize Patient Response (SummarizePatientResp)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Pharmacy Benefits Reverification</a></td></tr></tbody></table>

## Summarize Patient Response for Benefits Reverification and Prompt Template

This agent action uses the Summarize Patient Response flow, which uses the Summarize Patient Response prompt template of type Objects Summary to generate a summary of patient's updated personal and healthcare details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This agent action is also available for Health Cloud.