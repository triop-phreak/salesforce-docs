---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8949a263700972de43a11c638813a13126412228dfc089966197c9c8bcc45af7
title: Show Sources When Using Answer Questions with Knowledge Standard Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_trust_show_citations_for_answer_questions_with_knowledge_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_show_citations_for_answer_questions_with_knowledge_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a141589fe8c992da3716f1901e089df188c58279cccfbcb597a8abd985f2208
description: The Answer Questions with Knowledge standard action currently supports prompt-based citations that display the source URLs at the end of the response. To include in the generated response, you must enable the option to show sources for the agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Show Sources When Using Answer Questions with Knowledge Standard Action

The Answer Questions with Knowledge standard action currently supports prompt-based citations that display the source URLs at the end of the response. To include in the generated response, you must enable the option to show sources for the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30667e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30667e79 ">To configure citations mode for actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30667e79 ">Manage AI Agents AND the required permissions for your agent type </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30667e79 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30667e79 ">OR</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30667e79 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30667e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To see citations in responses, the agent must be [activated](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter agents, and then select **Agentforce Agents**.
2. Launch your agent in Agentforce Builder and from the sidebar, select **Data.**
3. Select the **Show sources** checkbox. For Knowledge based data libraries that’re assigned to agents who interact with external customers, you’ll need to enter the Salesforce Knowledge domain URL. If you don’t include a specific Knowledge domain URL, it defaults to the publicly available URL. Learn more about [Knowledge domains](https://help.salesforce.com/s/articleView?id=xcloud.faq_domain_name_what.htm&type=5&language=en_US).![A window displays data library page with show sources check box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/citations_knowledge_config.png)
4. Save your work.

At run time, citations appear at the end of a response as a numbered, clickable list of original sources used to generate the response. The inline numbers refer to the source number in the list. If a citation involves an image, then the response includes a clickable link to the image.

#### See Also

- [Build Trust in AI Responses with Citations](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_citations.htm&release=264.0.0&type=5 "Citations link AI-generated responses to the grounding sources that are relevant to the response. Use citations to see what information the large language model (LLM) used to generate the response, and to verify the validity of the source data. Citations help you identify potential inaccuracies or hallucinations in the generated responses, increasing your confidence in using AI tools.")