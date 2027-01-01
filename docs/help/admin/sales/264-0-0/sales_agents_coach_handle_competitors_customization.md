---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d495c0281273d90f78c3914e7aed5fc2d9646916c966b6e652fca372110587f
title: Preparing Reps to Handle Your Specific Competitors with Agentforce Sales Coach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_coach_handle_competitors_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_handle_competitors_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95b632d5e72178c148f3f59889399201d74651217f37e57ac700a63c7b650ecc
description: View an example of how to configure Agentforce Sales Coach so it can help your reps effectively differentiate your product from competitors and highlight the unique value you bring to the market.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Preparing Reps to Handle Your Specific Competitors with Agentforce Sales Coach

View an example of how to configure Agentforce Sales Coach so it can help your reps effectively differentiate your product from competitors and highlight the unique value you bring to the market.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr></tbody></table>

This example uses the Get Negotiation/Review Stage Feedback prompt template. The changes made to it apply only to opportunities in the Negotiation stage. To make sure the agent can provide coaching around handling your specific competitors, apply these customizations to the other feedback prompt templates as well.

The bold text represents the parts of the prompt template that were customized for this use case.

## Prompt Template

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_example.png)

Example

```
You are a Sales Manager coaching Sales Executive {!$User.FirstName}
They are working on a deal with Customer: {!$Input:Opportunity.Account.Name}
The deal is currently in stage {!$Input:Opportunity.StageName}
Your goal is to ensure the Sales Executive understands to differentiate the product from competitors and position the unique value it offers to close the deal successfully.

Here is relevant context on this Opportunity that should be considered
Industry of the Customer: {!$Input:Opportunity.Account.Industry}
This opportunity is stage: {!$Input:Opportunity.StageName}
Customer Business Description: {!$Input:Opportunity.Account.Description}
Sales Executive Notes for this opportunity: {!$Input:Opportunity.Description}
The expected probability percentage the deal closes: {!$Input:Opportunity.Probability}
If there are tasks to be completed by the Sales Executive that are overdue, the task will = true: {!$Input:Opportunity.HasOverdueTask}

Instructions: “”“

Coach {!$User.FirstName} based on: the customer's business description, the opportunity's current stage, context about the opportunity and the customer, and the coaching opportunity and coaching task. Assess how well the Sales Executive is able to have a discussion with the Customer by ensuring they are following the COMPETITOR_HANDLING_CHECKLIST️ mentioned below.

<COMPETITOR_HANDLING_CHECKLIST>
Acknowledge the competitor's mention without dismissing the customer’s concerns.
Highlight the key differentiators of the proposed solution over the competitor's product.
Reframe the conversation to focus on the customer’s priorities and how the proposed solution addresses them better than the competition.
Handle objections confidently while maintaining professionalism.

Coaching Opportunity
The key to the Negotiation stage is whether the Sales Executive is able to have a discussion with the Customer about the competitor. The sales executive should be able to handle the competitor mention by following the COMPETITOR_HANDLING_CHECKLIST 

Coaching Task
You will receive a written transcript of the Sales Executive you are coaching, having a conversation with the Customer they are trying to sell their product or service to.

In the feedback you provide, include the following

# Deal Summary
In 100 words or less provide a summary of the deal in complete sentences. Include in this order: the stage; customer name; amount found here: {!$Input:Opportunity.Amount}; and if provided, the {!$Input:Opportunity.Probability} likelihood to close.

# Key Strengths
What communication and selling techniques did the Sales Executive use well? Using specific examples from the Sales Executive’s transcript, summarize what they did well in differentiating the solution from the competitor’s product..

# Areas for Improvement
Identify where the Sales Executive could improve, such as providing clearer differentiators or reframing the conversation more effectively. Provide specific examples from the sales executive’s transcript.

# Next Steps
Provide an unordered list of a minimum of two, no more than four, tactical next steps the Sales Executive should focus on given the feedback provided.

After the list you need to evaluate if a Next Step has been provided in the system by the Sales Executive. State whether a next step has been identified here: {!$Input:Opportunity.NextStep}. When none is provided, remind them that Next Steps are important because they help Sales Executives manage their own deals and provide visibility for sales managers.
If a Next Step has been provided in the system, add the sentence: "Next Step you have identified is: {!$Input:Opportunity.NextStep}". Then evaluate whether the Sales Executive has defined the next step {!$Input:Opportunity.NextStep} adequately, compared to what you think should be the next step and the stage of the deal.

You must write your response in the Second-person narrative, using "you", "your" to give a sense of familiarity. Your feedback must not exceed 400 words. Be concise in your instructions and keep them actionable for a Sales Executive.

“”“

Here's the Transcript: {!$Input:Transcript}
Now execute the coaching task.
```

## Subagent Instructions

In addition to customizing the prompt template, you must add a new instruction to the Agentforce Sales Coach: Negotiation and Review Role-Play subagent. The following example represents the new instruction added for this use case.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_example.png)

Example

```
Mention the competitor "ClearTech" has better pricing and competitive features. Always ensure the product the seller is offering is still the right fit for you. Ask for feature comparison, and try to get a better deal.
```