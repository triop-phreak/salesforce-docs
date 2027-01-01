---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85be1511dd08fbe6ef182985df3d3644f90721b0142be281b27649564145f5ac
title: Actions in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_actions_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_actions_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e9b125b0be5f048aa9d7254e4b697095487615c719e0e149ca59a774a715ac1
description: Service Assistant automatically adds actions to plan steps by comparing your action descriptions and input and output instructions against the record details and grounding sources.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Actions in Service Assistant

Service Assistant automatically adds actions to plan steps by comparing your action descriptions and input and output instructions against the record details and grounding sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Service Assistant identifies which actions to include in plan steps in two ways. With context matching, it matches action descriptions against the record details and your grounding sources. With direct references, you name a specific action in your subagent instructions.

## Context Matching

The first way an action is added to a plan step is through context matching. Service Assistant analyzes the record to understand the context in real time and then reviews your grounding sources to find relevant information. How that matching works depends on whether your grounding source is subagent instructions or knowledge articles.

If a subagent instruction states to complete a required task or procedure, Service Assistant looks for an action description that reflects that language and adds the best matching action to the plan.

For example, an instruction states, "As a first step, always retrieve the order transaction record using the customer's name and email." Service Assistant then searches for a related action to complete the text. If Service Assistant doesn't find an action, it tells the service rep to gather the order information manually.

Knowledge articles don't directly map to individual actions. Instead, Service Assistant retrieves relevant article content based on the record context and then creates a plan step. Action descriptions that reflect the scenario and conditions described in the article are more likely to be matched at the right step.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79156e76">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79156e79">Content Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d79156e76 ">Knowledge Article</td>

            <td data-label="Content Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d79156e79 ">
              <p><em>Name:</em> Handling Billing Issues</p>
              <p style="margin-bottom:0;">
                <em>Content:</em> When a customer contacts support about an incorrect charge, first
                investigate the recent transaction history to identify billing discrepancies
                or confirm whether there's a disputed charge on the account.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d79156e76 ">Action Description</td>

            <td data-label="Content Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d79156e79 ">
              <p><em>Name:</em> Get Billing History </p>
              <p style="margin-bottom:0;"><em>Description:</em> Retrieves the customer's
                transaction logs and history. Use this action when a service rep is investigating a billing
                discrepancy or disputed charge.</p>
            </td>

          </tr>
        </tbody>
      </table>

Because the action description explicitly uses the phrases "billing discrepancy" and "disputed charge" found in the article, Service Assistant can easily verify that the "Get Billing History" action is the correct tool to use when the article content is retrieved during a plan step.

## Direct References

The second way an action is matched is through a direct reference to the action name in your subagent instructions. This direct reference gives Service Assistant an explicit signal to include an action at that step. Here are some examples.

- As the first step, always verify the customer's identity using the Verify Customer Identity action. After verification is complete, proceed to review the customer's open cases.
- Always send an email that summarizes the return policy, refund timeline, and next steps for the customer. Use the Send Email action.
- As a final step, always summarize the case and assistance provided and send a wrap-up email to the customer. Use the Summarize Case action.

This example shows how to call an action in a subagent instruction using a direct reference.

![Grounding diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_action_direct_reference.png)

## Choosing the Best Matching Strategy

The two strategies aren't mutually exclusive and are best used in combination. Choosing the right one depends on whether you need a step to be situational or mandatory.

 
| Matching Strategy | When to Use It |
| --- | --- |
| Context Matching (Automatic) | Best for situational steps where an action runs only when specific conditions are met. Because dynamic plans search grounding sources (knowledge articles and subagent instructions) in real time, this approach relies heavily on how well your action descriptions align with those sources. Focus on using specific language in your action descriptions that mirrors the scenarios and terminology in your grounding content. This keeps your instructions clean by removing the need to account for every possible condition. |
| Direct References (Explicit) | Best for mandatory steps where a specific action always occurs, regardless of context. Use this option to force Service Assistant to include an action, providing the predictability needed for required procedures such as identity verification. |

In general, use direct references for essential, required steps. For conditional tasks, rely on context matching, where Service Assistant searches and retrieves relevant information from your knowledge articles to identify the appropriate action.

## Action Matching Considerations

As you set up and test action matching, keep these considerations in mind.

When you reference action names in subagent instructions, always use the action label, not the action API name. Referencing the API name causes errors in step creation.

After an action is executed, Service Assistant sometimes responds with an open-ended prompt rather than proceeding to the next step automatically. For example, it responds with something like "The record is updated. Let me know how to proceed." To make sure that the plan continues, explicitly state what happens next in your subagent instructions. For example: "After the action completes, immediately proceed to verify entry requirements."

As you test your dynamic plans, pay attention to which actions are presented and where they're missed. Refining an action description can improve automatic matching. Adding a direct reference increases the chances of a specific action running at the right step.