---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3ad58849886335fedc93333c089d3671e2585b9579ed86ae245ad0dcbc4971
title: Best Practices for Agent Action Instructions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_instructions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_instructions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d3710a906454841d7fc274bb5270dc27b502bbe1ad612185e0ffcf6139b0677
description: Action instructions tell an agent what your action does and when to use it. When you create a custom action, carefully plan and test your instructions to ensure that your action performs as expected.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Best Practices for Agent Action Instructions

Action instructions tell an agent what your action does and when to use it. When you create a custom action, carefully plan and test your instructions to ensure that your action performs as expected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

The names and instructions for agent actions and their inputs and outputs determine when and how an action is used. AI agents use a large language model (LLM) and the reasoning engine to search through all subagents and actions assigned to an agent and select one or more to execute in the conversation, based on the user’s question or request. The more effective the instructions, the more predictably the action performs.

Effective instructions vary by action and use case. For best results, test your action in Agentforce Builder and iterate until your action meets your requirements.

## Instructions for Actions

Action instructions describe what your action does and when to use it in a conversation. The most important element of action instructions is a concise natural language description of what your action does, usually one to three sentences written as an instruction to the LLM. The description can include the goal or task of the action, any use cases for the action, and the objects or records it uses or modifies. In general, the more relevant detail you include in your instructions, the easier it is for the LLM to differentiate between actions.

  
| Example Agent Action | Less Effective Description | More Effective Description |
| --- | --- | --- |
| Update Contact Phone Number | Updates a phone number. | Updates the user’s phone number associated with their contact record. If no matching contact exists, creates a new contact record. |
| Query Records | Provides the ability to use natural language to query information about Salesforce CRM records. | Finds and retrieves Salesforce CRM records based on user input and specific conditions, such as field values. This action automatically identifies the correct records and object type. |
| Track Order | Action to get tracking information for an order. | Returns tracking information for a customer order based on the tracking number and destination ZIP code. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip LLMs work best when you use unique or varied language. When naming agent actions, instead of starting similar actions with the same verb (for example, “Get”), try a variety of related verbs (for example,”Get,” “Find,” “Identify,” “Retrieve”). When writing agent action instructions, remove or revise nonessential phrases that are repeated across multiple actions (for example, “This code snippet…,” “Provides the ability to…”).

In many cases, the natural language description is all that’s required for an agent to use your action as expected. However, some actions require more details after testing. Here are some options for refining your action description.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.44444444444444%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135038e166">What to Include</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135038e169">When to Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135038e172">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="What to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e166 ">One to three utterances, or example customer inputs</td>

            <td data-label="When to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e169 ">
              <p>Include examples of customer messages that you expect to trigger your action to
                help the LLM match a given customer input to your action.</p>
              <p>If you include multiple
                utterances, minimize overlap.</p>
              <ul>
                <li>Vary the length, grammar, and word choice of your utterances.</li>
                <li>If it makes sense for your use case, phrase one utterance as a statement and
                  another as a question.</li>
                <li>Provide different utterances for the different ways your action can be used
                  (for example, updating fields on a case versus an account or drafting versus
                  revising an email).</li>
              </ul>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e172 ">
              <ul>
                <li>“What’s the address for the Acme account?”</li>

                <li>“Show me all open opportunities with a close date before 10/31/24."</li>

              </ul>
              <ul>
                <li>“What’s your return policy?”</li>

                <li>“How do I fix an issue?”</li>

                <li>“What features does a product have?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="What to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e166 ">Dependent actions</td>

            <td data-label="When to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e169 ">Some actions use other actions, often system actions, to get required
              information. If a required action is missing from a plan or actions aren’t being
              called in the right order, you can specify them by API name.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e172 ">
              <p>The action IdentifyRecordByName must be called directly prior to this action
                to get a single record ID as input.</p>
              <p style="margin-bottom:0;">If the IdentifyRecordByName action is
                part of the plan, it must run before GetRecordFieldsAndValues.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="What to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e166 ">Examples of how you want the action to function</td>

            <td data-label="When to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e169 ">
              <p>Examples don’t generalize well, but they can be helpful when an agent makes a
                consistent mistake.</p>
              <p style="margin-bottom:0;">In general, LLMs understand examples of what to do better than
                examples of what not to do, but you can test with either.</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d135038e172 ">This action should be called only when a more specific summarization action
              isn’t available.</td>

          </tr>
        </tbody>
      </table>

## Instructions for Inputs and Outputs

Instructions for inputs and outputs describe how to format and use the parameter. In the instructions for an input, specify what information is required to complete the action. In the instructions for an output, specify the result of the action and what an agent returns to the user.

LLMs don’t have a complete understanding of context, including the Salesforce context. In other words, an LLM doesn’t always know the number of characters in a Salesforce record ID or the names of Salesforce objects. Concise but detailed instructions help an agent retrieve necessary information and return relevant results. The best way to determine the right level of detail is to test and iterate on your instructions.

When writing instructions for an input or an output, consider:

- The data type of the information: “an 18-character ID,” “a rich-text answer to the user’s question.”
- Any specific fields or values: “contains the contact ID and expected delivery date”.
- How the information is retrieved or generated: “For a new email, retrieve the ID from the user's input. For a revised email, retrieve the ID from the conversation history.”
- Any special rules about how you expect the action to be used: “Don’t generate SQL or SOQL.”, “Required only when the user wants to revise an earlier draft.”, “The API name is used to identify Salesforce record field-value pairs from the user request.”

Here are some examples of effective instructions for inputs and outputs.

 
| Input or Output Parameter | Instructions |
| --- | --- |
| recordId | The single ID of the Salesforce CRM record to create the summary for. For example: recordId, record\_id, recordIds\[0\], accountId. |
| objectApiName | The API name of the Salesforce object (such as Account or Opportunity) associated with the record the user wants to find. The name can be obtained from the context and doesn’t require the IdentifyObjectByName action. |
| summary | The rich text summary created for the specified record. |
| searchResults | A list of the matching Salesforce CRM record IDs in descending order of relevance. |
| generatedEmail | A JSON object that contains the recipient ID, subject line, and body of the email. |