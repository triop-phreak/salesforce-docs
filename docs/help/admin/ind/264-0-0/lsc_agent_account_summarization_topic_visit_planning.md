---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 640a372a816f075dd35b0f54a4bc1fad7cba2f0b3f0474735d1a8ee872af287b
title: "Agent Topic: Pre Visit Planning"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_agent_account_summarization_topic_visit_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_topic_visit_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc9a8f1aff011ab89a9d5865d82f887efb7f5b62f1d878d1f981cd983d614ff
description: The Pre Visit Planning topic helps optimize customer interactions by providing informed, personalized insights and summaries. The topic processes the user's utterances to extract the provider's name and the user's territory, and calls the Identify Record By Name action and the Generate Healthcare Provider Summary action to generate account summaries.
products:
  - Life Sciences
release: "264"
---
# Agent Topic: Pre Visit Planning

The Pre Visit Planning topic helps optimize customer interactions by providing informed, personalized insights and summaries. The topic processes the user's utterances to extract the provider's name and the user's territory, and calls the Identify Record By Name action and the Generate Healthcare Provider Summary action to generate account summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud for Customer Engagement Add-on license, Agentforce for Life Sciences Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder. Also available with Einstein GPT Trust and Genie Data Platform Starter add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Topic Details">
      <caption>Topic Details</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54921e69">topic </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54921e72">description</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d54921e75">Included Agent Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="topic" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54921e69 ">PreVisitPlanning </td>

          <td data-label="description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54921e72 ">Help key account managers, medical science liaisons, and field sales reps prepare
            for visits by generating contextual summaries of provider records</td>

          <td data-label="Included Agent Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d54921e75 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_generate_healthcare_provider_summary.htm&amp;type=5&amp;language=en_US" target="_blank">Generate Healthcare Provider Summary</a>*</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;type=5&amp;language=en_US" target="_blank">Identify Records By Name</a></p>
          </td>

        </tr>
      </tbody>
    </table>

\*This action executes one or more prompt templates.

## Examples of Utterances Classified to This Topic

- "Give me the summary for the current record."
- "Provide the Healthcare Provider summary for the current record."
- "What is the latest summary for the current record?"