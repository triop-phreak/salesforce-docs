---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7eb8e0ec8f22483fe3edf55b8ff69dfbdeec390a3cb7b7c08a9b809e5545cee
title: Agentforce Platform | Summarize Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_summarize_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b77aadbf1f1f58ed7ddab4ca4dbabc93a1be6fa92626bb805d93b8e6a44c3d6
description: Generates a summary of a record. The output depends on the record type and the prompt templates the user has access to.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Platform | Summarize Record

Generates a summary of a record. The output depends on the record type and the prompt templates the user has access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d81279e78">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81279e81">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d81279e78 d81279e81 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">SummarizeRecord</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Summarize Record</p>
              <p style="margin-bottom:0;">(summarizeRecord)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
        </tbody>
      </table>

## Summarize Record and Prompt Templates

This agent action calls the Summarize Record standard invocable action, which uses prompt templates of type Record Summary to generate record summaries. The specific prompt template executed varies based on the object type of the record to be summarized and the prompt templates the user has access to.

The Summarize Record standard invocable action identifies active prompt templates of type Record Summary and filters out prompt templates that aren’t included in the user’s licenses and permissions.

If a template matches the object type of the record to be summarized, the template is executed. Salesforce provides default templates for certain objects, such as accounts. These templates generate an enhanced, object-specific summary instead of a generic summary. If multiple matching templates exist, custom (database) templates are prioritized over Salesforce-provided (file-based) templates.

If no matching templates are found, the Summarize Record standard invocable action dynamically identifies key record fields and related data and then generates a prompt that summarizes the record. This generic summary can be used to create record summaries for custom and standard objects. It uses standard and custom fields to generate the summary.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Sales Summaries and Sales Email are included in the Single Record Summary and General CRM subagents, respectively. Summaries of accounts, contacts, leads, and opportunities are available with the Agentforce Employee Agent through the Summarize Record action, with the Sales Summaries User permission set.

## Considerations

- Only records that are searchable and User Interface API-enabled can be summarized. Data Cloud and other data sources aren’t supported.
- Users can summarize one record, not multiple records.
- Users can’t filter summaries based on specific criteria. For example, users can’t summarize only the activities for an opportunity or only the case history for an account.
- Users can’t refine a previously generated summary.
- The summary doesn’t include news related to the account or company.
- You can clone the Salesforce-provided prompt templates in Prompt Builder and customize the default templates so they’re tailored to your organization’s needs.

## Best Practices for Structuring Prompts in Summarize Record Actions

Prompts set expectations for how a large language model (LLM) summarizes data in a record. Review best practices for structuring Summarize Record prompts to guide the model with the right context, format, and tone so that your summaries are clear, consistent, and useful across summarization, analysis, classification, or insight generation use cases.

- Define the model's role with a clear persona: Start your prompt by assigning the model a relevant role or perspective (for example, “You are a Salesforce CRM analyst”). This helps the model understand the context and respond accordingly.
- Separate instructions from data: Structure the prompt into two distinct sections, one for instructions and one for the record data. Use clear tags like ### Instructions and ### Data to avoid confusion and help the model focus on the right parts.
- Be specific about what the model should focus on: Clearly indicate the fields, themes, or patterns you want the model to identify such as deal value, stage, key stakeholders, blockers, or next steps. Vague prompts can lead to incomplete or overly generic responses.
- Include formatting and tone guidance: Mention how the output should be structured—as bullet points, numbered lists, or in a specific tone. Consistent formatting helps maintain readability across outputs.
- Add a sample output: If possible, include a short example summary in the prompt to demonstrate the desired tone, structure, and level of detail. This helps guide the model's response more effectively.
- Keep it concise: Avoid long or overly complex prompts. Large prompts and responses may hit token limits, which can cause incomplete outputs or latency. Focus on clarity and brevity.

The following example shows how to apply the best practices in a complete, well-structured prompt for the Summarize Record action.

Let’s assume you’re an experienced Salesforce CRM analyst who specializes in analyzing sales opportunities and creating concise summaries.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

```
-----instructions-----
Please analyze this Salesforce opportunity record and create a summary focusing on key deal details.

Focus on:
- Amount
- Stage
- Account Name
- Close Date
- Next Step
- Key Stakeholders

Format the output as follows:
- Start with a one-line executive summary
- Use bullet points for deal details
- Bold the deal value and stage
- Include a 'Next Steps' section at the bottom

Example output:
ACME Corp Deal – $500K opportunity in Negotiation stage, led by John Smith.
- Deal Value: $500,000
- Current Stage: **Negotiation**
- Key Contact: John Smith (Decision Maker)
Next Steps: Contract review scheduled for 5/15

Keep the full summary to 3–4 sentences total.

-----data-----
{
    "accountName": "ACME Corp",
    "opportunityName": "Q3 Expansion Opportunity",
    "amount": 500000,
    "stage": "Negotiation/Review",
    "closeDate": "2024-05-15",
    "nextStep": "Contract Review",
    "keyStakeholders": [
      {
        "name": "John Smith",
        "role": "Decision Maker"
      },
      {
        "name": "Priya Das",
        "role": "Legal"
      }
    ]
  }
```

#### See Also

- [Prompt Template Types](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_template_types.htm&release=264.0.0&type=5 "Learn about the prompt template types available in Prompt Builder.")
- [_User Interface API Developer Guide:_ All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm)