---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e74218cb4f2294736494174c6353fc5f9bb00e57f778498ad519ded0ef95875f
title: Personalization | Understand User Intent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_persnl_understand_user_intent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_persnl_understand_user_intent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8ceb5e15dfc3342f991a7470d82f37456954a428ca7fa48500c0c0cee3ffd9
description: Understands a user's natural language query to extract their intent, including the item and relevant filter criteria, which results in more personalized recommendations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Personalization | Understand User Intent

Understands a user's natural language query to extract their intent, including the item and relevant filter criteria, which results in more personalized recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Professional</strong>, and <strong>Developer</strong> Editions with Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d193548e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193548e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d193548e70 d193548e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">UnderstandUserIntent</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Personalization__understandUserIntent</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_setup_configuration.htm&amp;language=en_US" target="_blank">Setup Configuration</a></td></tr></tbody></table>

## Chain with Personalization | Get Recommendations Action

Combine the Personalization | Understand User Intent and Personalization | Get Recommendations actions to make full use of their potential. The user intent and filter criteria extracted by the first action provide the Get Recommendations action with the precise input needed to generate optimal product or content recommendations.

## Personalization | Understand User Intent and Prompt Templates

This action uses a prompt template of type Intent Retrieval to extract a user’s intent and filter criteria from conversational input.

## Guidelines and Considerations

- This action is designed to work in tandem with the Get Recommendations action. Its primary function is to extract the user's intent, which is then used by Get Recommendations to deliver more tailored results. Both actions are included together in the Get Personalized Recommendations standard subagent.

#### See Also

- [Personalization | Get Recommendations](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_persnl_get_personalized_recommendations.htm&release=264.0.0&type=5 "This agent action generates product and content recommendations tailored to the user’s preferences, behavior, and interactions. The recommendations are based on the current context or specific user query.")