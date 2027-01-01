---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a571d40f7af36ad033ed83f54f4ffdea99eae261aacbd3a5fcbbc0dd98348e08
title: Agentforce Sales Coach Feedback for Ready-To-Use Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_coach_feedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_feedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaf3818111e9dc23a116609143a3633db4ff71401c01f9f6fa3700b8c6b0462d
description: The Sales Coach agent provides reps with feedback based on the criteria established in prompts templates. To get started, the agent offers specific prompts for default opportunity stages that align and provide the large language model (LLM) with stage-specific criteria to look for. Review the prompt templates and referenced Customer Responsibility Matrix data, and update the instructions to reflect your selling guidance and stages.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce Sales Coach Feedback for Ready-To-Use Scenarios

The Sales Coach agent provides reps with feedback based on the criteria established in prompts templates. To get started, the agent offers specific prompts for default opportunity stages that align and provide the large language model (LLM) with stage-specific criteria to look for. Review the prompt templates and referenced Customer Responsibility Matrix data, and update the instructions to reflect your selling guidance and stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr></tbody></table>

## CRM Data

For the Sales Coach agent to provide reps with accurate feedback and effective coaching, we provide the agent with visibility to select CRM data from the opportunity the rep is accessing the agent from. The fields in the CRM data column represent the data fields that the agent needs access to for effective coaching.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4805e72">Opportunity stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4805e75">CRM data element</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e72 ">Qualification</td>

            <td data-label="CRM data element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e75 "><a name="sales_agents_coach_feedback__ul_ejc_nsn_pdc"><!-- --></a>
              <ul id="sales_agents_coach_feedback__ul_ejc_nsn_pdc">
                <li>User.FirstName</li>

                <li>OpportunityId.Account.Name</li>

                <li>OpportunityId.StageName</li>

                <li>OpportunityId.Account.Industry</li>

                <li>OpportunityId.Account.Description</li>

                <li>OpportunityId.Description</li>

                <li>OpportunityId.Probability</li>

                <li>OpportunityId.IqScore</li>

                <li>OpportunityId.HasOverdueTask</li>

                <li>OpportunityId.Amount</li>

                <li>OpportunityId.NextStep</li>

                <li>OpportunityId.HasOpenActivity</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e72 ">Needs Analysis</td>

            <td data-label="CRM data element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e75 "><a name="sales_agents_coach_feedback__ul_fjc_nsn_pdc"><!-- --></a>
              <ul id="sales_agents_coach_feedback__ul_fjc_nsn_pdc">
                <li>User.FirstName</li>

                <li>OpportunityId.Account.Name</li>

                <li>OpportunityId.Account.Industry</li>

                <li>OpportunityId.StageName</li>

                <li>OpportunityId.Account.Description</li>

                <li>OpportunityId.Description</li>

                <li>OpportunityId.HasOverdueTask</li>

                <li>OpportunityId.NextStep</li>

                <li>OpportunityId.HasOpenActivity</li>

                <li>OpportunityId.Snapshot</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e72 ">Proposal/Pricing Quote</td>

            <td data-label="CRM data element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e75 "><a name="sales_agents_coach_feedback__ul_gjc_nsn_pdc"><!-- --></a>
              <ul id="sales_agents_coach_feedback__ul_gjc_nsn_pdc">
                <li>User.FirstName</li>

                <li>OpportunityId.Account.Name</li>

                <li>OpportunityId.StageName</li>

                <li>OpportunityId.Account.Description</li>

                <li>OpportunityId.Description</li>

                <li>OpportunityId.NextStep</li>

                <li>OpportunityId.Account.Industry</li>

                <li>OpportunityId.Snapshot</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e72 ">Negotiation/Review</td>

            <td data-label="CRM data element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e75 "><a name="sales_agents_coach_feedback__ul_hjc_nsn_pdc"><!-- --></a>
              <ul id="sales_agents_coach_feedback__ul_hjc_nsn_pdc">
                <li>User.FirstName</li>

                <li>OpportunityId.Account.Name</li>

                <li>OpportunityId.Account.Description</li>

                <li>OpportunityId.Description</li>

                <li>OpportunityId.NextStep</li>

                <li>OpportunityId.Account.Industry</li>

                <li>OpportunityId.Snapshot</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Feedback Criteria

The Sales Coach agent analyzes the transcript from the rep’s presentation to identify how well the rep can answer stage-specific questions included in the prompt template. The agent also compares the rep’s answer to the information from the CRM data fields included in the prompt template. All this information is used to generate feedback and coaching guidance for the rep.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4805e270">Opportunity stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4805e273">Stage-specific questions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e270 ">Qualification</td>

            <td data-label="Stage-specific questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e273 ">
              <ul>
                <li>What’s the business of the customer?</li>

                <li>What problem is the customer trying to solve?</li>

                <li>How does solving these problems help the customer?</li>

                <li>Why is the timing good for them?</li>

                <li>What’s the customer's budget?</li>

                <li>If the customer’s budget is less than the opportunity amount, how can the sales
                  executive resolve that so that the deal can move forward in the sales process?</li>

                <li>What other solutions is the customer considering?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e270 ">Needs Analysis</td>

            <td data-label="Stage-specific questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e273 ">
              <ul>
                <li>Why are our solutions a good fit for the customer?</li>

                <li>How are our solutions better than our competitors?</li>

                <li>How well do our solutions scale for the customer?</li>

                <li>What resources are available to implement the solutions?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e270 ">Proposal/Pricing Quote</td>

            <td data-label="Stage-specific questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e273 ">
              <ul>
                <li>Where is the customer in the buying cycle?</li>

                <li>What’s the process to generate purchase orders?</li>

                <li>Who are the customer’s key decision makers for purchasing solutions or
                  services?</li>

                <li>Are the key decision makers added to the opportunity?</li>

                <li>How can you communicate the value of our solutions to those decision makers?</li>

                <li>What’s the status of quantifying return on investment with the decision makers?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Opportunity stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e270 ">Negotiation/Review</td>

            <td data-label="Stage-specific questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4805e273 ">
              <ul>
                <li>Have you confirmed that all key decision makers are in support of the deal?</li>

                <li>Have you offered a discount or other pricing incentive to the customer?</li>

                <li>Have you sufficiently addressed all customer objections and concerns related to your
                  proposal?</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Feedback Output

The Sales Coach agent analyzes rep’s transcripts from their presentation or role-play session. It assesses their proficiency and effectiveness in responding to stage-specific questions and cross-references the transcript with the opportunity’s CRM data. Using this information, it then generates a comprehensive feedback report for the rep to review.

Feedback is generated and broken down into categories based on the type of practice exercise that they completed.

Feedback for presentation practice sessions is provided in these categories.

 
| Category | Description |
| --- | --- |
| Deal Summary | Summarizes the opportunity using the specified CRM data fields. The summary includes the opportunity stage, customer name, amount, and probability to close (if available). |
| Feedback | States whether the rep was successful in answering the stage-specific questions for the opportunity stage the deal is in. Includes direct quotes from the rep during the practice session to be used as examples and supporting evidence for feedback. |
| Needs Attention | Verifies whether the rep’s presentation aligns with the CRM data for the object record and calls out any discrepancies. If no discrepancies are found, checks for any overdue activities. |
| Next Steps | Provides an unordered list of two to four tasks for the rep to focus on based on the feedback provided. |

Feedback for role-play sessions is broken down into these categories.

 
| Category | Description |
| --- | --- |
| Deal Summary | Summarizes the opportunity, using the specified CRM data fields. The Summary includes the opportunity stage, customer name, amount, probability to close (if available), IQ score, and any changes to the current amount. |
| Overall Impression | States whether the rep successfully answered the stage-specific questions and directly quotes the rep to support the feedback generated. |
| Key Strengths | Describes what the rep did well, such as any communication or selling techniques used. |
| Areas for Improvement | Describes instances when the rep can be effective in their response and communication. |
| Next Steps | Provides an unordered list of two to four tasks for the rep to focus on based on the feedback provided. |