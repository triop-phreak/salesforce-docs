---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc01d17d6a6acfd3257a8d5d4d486b0c7686af070ee03ce9a286a56e29ac2c6c
title: Agentforce (Default) for Sales Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_copilot_for_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_copilot_for_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a293ea882968cff8c887aff4760c6a41720c300af36f8ec702b31cbf7a02104
description: Agentforce (Default) subagents and actions related to sales are designed to help sellers effectively manage deals, handle deal closures, explore conversations, stay on top of customer communication, and forecast sales revenue. Each action is mapped to one or more subagents.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce (Default) for Sales Setup

Agentforce (Default) subagents and actions related to sales are designed to help sellers effectively manage deals, handle deal closures, explore conversations, stay on top of customer communication, and forecast sales revenue. Each action is mapped to one or more subagents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited Editions</strong> with the Einstein for Sales add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6014e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e69 ">To set up Sales actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e69 ">
              <p>Manage Agentforce Default Agent </p>
              <p>OR </p>
              <p>Customize Application</p>
              <p>OR
              </p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6014e124">SUBAGENT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6014e127">action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6014e130">Functionality </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6014e133">Additional user permissions needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6014e136">Prerequisite features</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6014e140">notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="SUBAGENT" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d6014e124 ">Close Deals</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_close_plan.htm&amp;type=5&amp;language=en_US" target="_blank">Create Close
                Plan</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Create Close Plan helps reps achieve their quotas by providing AI-generated
              plans that include advice and steps for closing deals. Close plans include data from
              records related to a specific opportunity, so the steps are personalized to the
              customer and the rep’s sales process.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Close Plan</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default) </p>
              <p style="margin-bottom:0;">Einstein Activity
                Capture</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_product_pricing.htm&amp;type=5&amp;language=en_US" target="_blank">Get Product
                Pricing</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Get Product Pricing shows the pricing information for a product, including
              relevant historical data from previous deals involving the same product.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Get Product Pricing</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="SUBAGENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e124 ">Conversation Explorer</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_explore_conversation.htm&amp;type=5&amp;language=en_US" target="_blank">Explore
                Conversation</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Explore Conversation answers a user’s questions about a voice or video call
              based on the call transcript. For example, if the user enters “What was the customer
              sentiment on the call?” in the Agentforce panel, the agent delivers an answer based
              on the customer’s language in the call transcript.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Einstein Sales Call Explorer</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Einstein Conversation
                Insights (ECI)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=sales.eci_add_call_explorer.htm&amp;type=5&amp;language=en_US" target="_blank">Required setup</a>
              </p>
              <p style="margin-bottom:0;">The Explore Conversation agent can’t answer a user's question about a voice call
                that’s identified by name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SUBAGENT" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d6014e124 ">Communicate with Customers</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">Meeting Follow-Up
                Email</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Einstein Meeting Follow-Up Email saves reps time by producing AI-generated
              emails based on customer calls. Meeting Follow-Up Email incorporates crucial meeting
              details into personalized emails and other communications that help reps reengage
              customers quickly after a call. This feature is available through the Draft or
              Revise Sales Email agent. When a user asks the agent to draft a meeting follow-up
              email and the user has access to Meeting Follow-Up Emails with Agentforce (Default),
              the agent uses the internal-only Meeting Follow-Up Sales Email prompt template to
              compose the email.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Meeting Follow-Up Email</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Einstein Conversation
                Insights (ECI)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">Enable ECI in Setup from the General Settings page. With ECI enabled, the agent
              generates a personalized email based on the last voice or video call. If the ECI
              feature isn’t enabled, the agent creates a sales email, using a template, without
              having any information related to the last call.</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_send_meeting_request.htm&amp;type=5&amp;language=en_US" target="_blank">Send Meeting
                Request</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Send Meeting Request generates a draft of a sales meeting request. The draft
              can include three time slots for a meeting and a link to the sender’s
              calendar.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Send Meeting Request&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Inbox
                Availability</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">Enable <strong class="uicontrol">Make Inbox Availabile to Users</strong> in Setup from the
              Salesforce Inbox page.</td>

          </tr>
          <tr class="">
            <td data-label="SUBAGENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e124 ">Forecast Sales Revenue</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_forecast_guidance.htm&amp;type=5&amp;language=en_US" target="_blank">Get Forecast
                Guidance</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Forecast Guidance gives sales managers clear insight into how their sales reps
              are performing. When users ask how a specific sales rep is doing, the agent
              calculates how that rep is tracking to meet their quota and identifies any risky
              deals.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Forecast Guidance User</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Salesforce
                Forecasting</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">
              <a href="https://help.salesforce.com/s/articleView?id=sales.forecasts3_implement_intro.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Salesforce Forecasting</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="SUBAGENT" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d6014e124 ">Manage Deals</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_add_record_to_cadence.htm&amp;type=5&amp;language=en_US" target="_blank">Add Record to
                Cadence</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Add Record to Cadence adds prospects to cadences.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Sales
                Engagement</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">Enable and configure the Sales Engagement feature in Setup from the
              <strong class="uicontrol">Automate</strong> tab of the Sales Engagement Settings page.
            </td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_a_label.htm&amp;type=5&amp;language=en_US" target="_blank">Create a
                Label</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Create a Label creates custom labels that can be used to organize and retrieve
              records easily. </td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_a_to_do.htm&amp;type=5&amp;language=en_US" target="_blank">Create a
                To-Do</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Create a To-Do creates tasks for pending actions and follow-ups. </td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_find_contact_interactions.htm&amp;type=5&amp;language=en_US" target="_blank">Find Contact
                Interactions</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Find Contact Interactions identifies deals or account that a specific contact
              has influenced. </td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Review Buying Committee&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_find_similar_opportunities.htm&amp;type=5&amp;language=en_US" target="_blank">Find Similar
                Opportunities</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Find Similar Opportunities searches for and returns a list of opportunities
              that are similar to, but not duplicates of, a specified Salesforce opportunity. The
              agent returns An explanation of the similarities is with each opportunity
              record.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">Requires users to have Read permission on Opportunities.</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_contact_role.htm&amp;type=5&amp;language=en_US" target="_blank">Identify Contact
                Role</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Identify Contact Role assesses how a contact affects the outcome of a deal,
              initiative, or account.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Review Buying Committee</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_key_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">Identify Key
                Contacts</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Identify Key Contacts identifies key contacts associated with an account or
              opportunity.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">Review Buying Committee</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_label_a_record.htm&amp;type=5&amp;language=en_US" target="_blank">Label a
                Record</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Label a Record applies custom labels to a record. By labeling records, sales
              reps can effortlessly organize them into groups, making it easier to manage, find,
              and access them efficiently. </td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_log_a_call.htm&amp;type=5&amp;language=en_US" target="_blank">Log a Call</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Log a Call creates a task to log a call with the customer. Add details such as
              the date, time, and purpose so you can easily find the call later on. </td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_prioritize_opportunities.htm&amp;type=5&amp;language=en_US" target="_blank">Prioritize Opportunities</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Prioritize Opportunities identifies a rep’s top sales opportunities and ranks
              them in order of priority based on specific instructions provided by the user or
              available opportunity data. An explanation for each opportunity’s rank is also
              returned.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p style="margin-bottom:0;">Agentforce (Default)</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">Requires users to have Read permission on Opportunities.</td>

          </tr>
          <tr class="">
            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_review_my_day.htm&amp;type=5&amp;language=en_US" target="_blank">Review My Day</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Review My Day helps sales reps stay on top of their day, with a view of their
              pending tasks, meetings, leads, opportunities, and track sales quota.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 "> NA&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Einstein Activity
                Capture</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 ">
              <p style="margin-bottom:0;" dir="ltr">Enable Einstein Activity Capture in Setup from the Settings page. This
                feature is optional. If this feature is turned on, the events listed include the
                events that are recorded in third-party integrations like Outlook and Gmail. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SUBAGENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e124 ">Prospect</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e127 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_find_past_collaborators.htm&amp;type=5&amp;language=en_US" target="_blank">Find Past
                Collaborators</a>
            </td>

            <td data-label="Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e130 ">Find Past Collaborators leverages EAC insights to identify individuals who have
              worked with important stakeholders in previous deals.</td>

            <td data-label="Additional user permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e133 ">NA&nbsp;</td>

            <td data-label="Prerequisite features" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e136 ">
              <p>Einstein Generative AI</p>
              <p>Agentforce (Default)</p>
              <p style="margin-bottom:0;">Premium Einstein Activity
                Capture</p>
            </td>

            <td data-label="notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e140 "> </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Sales Summaries and Sales Email are included in the Single Record Summary and General CRM subagents, respectively. Summaries of accounts, contacts, leads, and opportunities are available with Agentforce (Default) through the Summarize Record action, with the Sales Summaries User permission set.

#### See Also

- [Set Up Agents](https://help.salesforce.com/articleView?id=ai.copilot_setup.htm&type=5&language=en_US)
- [Standard Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_prompt_templates.htm&type=5&language=en_US)
- [Enable Einstein Generative AI](https://help.salesforce.com/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)