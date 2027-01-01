---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a8278a5b2acee4c0052b1f784b7701a19a0b9b4a66336110282eecbbb6bd31b
title: Set Up Agentforce Qualification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_set_up_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_set_up_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09d02f84d5a36e6e6afb8c00e32e5034ff5fd7aa22a6cc981d3f345e63a39792
description: Agentforce Qualification is an AI-driven capability that performs autonomous lead qualification in your organization. To set it up, turn on Qualification in your agent, define your qualification criteria, and enable the qualification summary.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up Agentforce Qualification

Agentforce Qualification is an AI-driven capability that performs autonomous lead qualification in your organization. To set it up, turn on Qualification in your agent, define your qualification criteria, and enable the qualification summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Einstein for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25538e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25538e66 ">To use Prompt Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25538e66 ">Einstein GPT Prompt Template User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25538e66 ">To access embedded AI components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25538e66 ">Einstein for Service Innovations</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Make sure that users have the [Einstein Summary Add-Ons and Permissions](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_permissions.htm&type=5&language=en_US).

## Turn On Qualification

The first part of setting up Agentforce Qualification is to turn it on. After it’s on, you define the qualification criteria that equip the agent to do its work.

1. From Setup, in the Quick Find box, enter Agentforce.
2. Select either **Inbound Lead Generation Agent** or **Lead Nurture Agent**.
3. Click the name of the agent that you want to configure. Or, create a new agent by using the guided setup.
4. In the agent’s configuration panel, turn on **Qualification**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Customer verification is automatically turned on when Agentforce Lead Qualification is enabled.

## Review the Required Fields

Search for and select the mandatory data fields required for the qualification process. These fields establish the minimum data quality that a lead must meet before you can qualify it. If any of the selected fields are empty, the Lead Qualification Agent automatically deems the lead as ‘Cold.’ You can select up to five required fields from the Lead record layout.

When the mandatory fields are empty, the Agent asks the prospect to provide answers for each required field over the course of a conversation.

- For email conversations, the Agent asks the prospect to answer all required fields.
- For chats on the web, the Agent asks for a maximum of two required fields at a time.

## Define Your Ideal Customer Profile

An ideal customer profile (ICP) is a detailed description of a company that’s a perfect fit for your products or services.

Of all the sales prospects in the market for your product or service, an ICP outlines the ones most likely to become paying customers. The agent uses this description as a way to evaluate a prospect and prioritize the most suitable individuals.

## Add the Qualifying Questions

We’ve included best in class questions for your Qualification Agent to use in its conversations with prospects. These questions work to confirm a lead’s interest, assess their specific needs, and determine the urgency of their timelines.

Add the key questions that your top representatives use to gauge leads’ interest, uncover what they need, and pinpoint when they plan to buy. With these questions, you can train the Qualification Agent to qualify like your top sales representatives do. And, you can make sure that your agent is asking the questions that are most indicative of your business. These questions serve as the foundational conversational guidance of the Qualification Agent, ensuring relevant and focused discussions.

## Enable Qualification Summary on the Einstein Summary Component

Make the Qualification Summary available to your users by adding it to the Einstein Summary Component.

1. Edit the Lead record page layout to include the Einstein Summary. For more details, see [Add Einstein Summary to a Page](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_add_to_page.htm&language=en_US&type=5).
2. Navigate to Prompt Template Type and click **Select**.
3. Click **Record Summary**.
4. Navigate to Prompt Templates, and click **Get Qualification Result**.
5. Save and activate the layout.