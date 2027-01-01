---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 974f77fb7d318d94ed4b23d60cd41563cff2d56594eb705727ac2298b46ec61c
title: Enable AI Features in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7a3726c96265394ef0d983827bd0b3e3d70caa221de8f02268c446b2e6b400a
description: Marketing Cloud Next includes features that use generative AI and predictive AI to save time and improve your key performance indicators (KPIs). These features aren't dependent on each other, so you can choose the features that best fit the needs of your business.
products:
  - Marketing
release: "264"
---
# Enable AI Features in Marketing Cloud Next

Marketing Cloud Next includes features that use generative AI and predictive AI to save time and improve your key performance indicators (KPIs). These features aren't dependent on each other, so you can choose the features that best fit the needs of your business.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85823e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e54 ">To enable AI features, including Agentforce</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e54 ">Marketing Cloud Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e54 ">To access the marketing agents</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e54 ">Marketing Team Agent Access</td>

          </tr>
        </tbody>
      </table>

## Set up AI in Marketing Cloud Next

To jumpstart a new marketing effort, AI can draft a campaign brief, a campaign, and campaign components. AI can also suggest a relevant segment. When you use AI, the security of your business and customer data is protected by the Einstein Trust Layer.

1. Set up [Salesforce Foundations](https://help.salesforce.com/s/articleView?id=xcloud.base_salesforce_foundations_setup.htm&language=en_US), which is required to enable marketing agent templates and access the latest Agentforce innovations for Salesforce Marketing apps.
2. Set up generative AI in Salesforce. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US). For guidance on deploying the Agentforce Employee Agent, see the [Agentforce Implementation Guide for Employee-Facing Agents](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/agentforce_implementation_employee.pdf).
3. To use Agentforce agents, enable the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US) and make sure that users have the required permissions.
4. Enable marketing AI features and agents.
    1. In Setup, search for Einstein & Agentforce.
    2. Enable all the AI features that you want to use, and set up the applicable marketing agent templates.

After you turn on these features, they're immediately available.

## Campaign Agent

Agentic campaigns and agentic content comprise the campaign agent. Adaptive campaign audiences work with agentic campaigns. Agentic campaigns and agentic content aren't standard Agentforce agents, and don't have associated standard actions. They don't use the Agentforce Employee Agent. For more information, see Setup AI for the Campaign Agent.

## Agentforce Agents and Standard Actions

Agentforce uses several marketing-specific agents and standard actions to create briefs, campaigns, campaign content, and journey selections.

After you enable generative AI and Agentforce, verify that the standard actions are there, and create any custom agents you need. For a full list of Agentforce actions, see the [Standard Agent Action Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&type=5&language=en_US). You can [customize the standard actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&type=5&language=en_US), and [add custom actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5&language=en_US) to the agents.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:35%">
            <col style="width:65%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85823e227">Agent Name</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85823e230">Associated Standard Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Agent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e227 ">Account Discovery</td>

              <td data-label="Associated Standard Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e230 ">
                <ul>
                  <li>Marketing Cloud: Get Marketing Scores</li>

                  <li>Marketing Cloud: Get Recent Activities</li>

                  <li>Marketing Cloud: Summarize Conversations</li>

                  <li>Marketing Cloud: Find New Buyer Group Members</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Agent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e227 ">Campaign Creation</td>

              <td data-label="Associated Standard Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e230 ">
                <ul>
                  <li>Marketing Cloud: Draft a campaign Brief</li>

                  <li>Marketing Cloud: Refine Campaign Preview</li>

                  <li>Marketing Cloud: Save Campaign Brief</li>

                  <li>Marketing Cloud: Create a Campaign from a Brief</li>

                  <li>Marketing Cloud: Save Campaign</li>

                  <li>Identify Record by Name</li>

                  <li>Marketing Cloud: Summarize a Campaign</li>

                  <li>Marketing Cloud: Generate Campaign Insights</li>

                  <li>Marketing Cloud: Identify Business Unit</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Agent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e227 ">Content Builder</td>

              <td data-label="Associated Standard Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e230 ">
                <ul>
                  <li>Marketing Cloud: Draft Content</li>

                  <li>Marketing Cloud: Create Section with Content</li>

                  <li>Marketing Cloud: Create Section</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Agent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e227 ">Marketing Planning and Operations</td>

              <td data-label="Associated Standard Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e230 ">
                <ul>
                  <li>Manage Marketing Planning Records</li>

                  <li>Get Marketing Object</li>

                  <li>Metadata and Planning Hierarchy</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Agent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e227 ">Distributed Marketing</td>

              <td data-label="Associated Standard Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e230 ">
                <ul>
                  <li>Marketing Cloud: Get Distributed Marketing Email Templates</li>

                  <li>Marketing Cloud: Get Marketing Engagement Activities</li>

                  <li>Marketing Cloud: Identify Top Engaged Unified Individuals</li>

                  <li>Marketing Cloud: Get Recommended Email Templates</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Agent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e227 ">Journey Decisioning (for Marketing Cloud Engagement+)</td>

              <td data-label="Associated Standard Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d85823e230 ">
                <ul>
                  <li>Marketing Cloud: Select Journey</li>

                  <li>Marketing Cloud: Create Journey Content</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

See the [Agentforce Marketing: Campaign Creation Onboarding Guide](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce-marketing-campaign-creation_onboarding-guide.pdf?_ga=2.128949388.1070081519.1763488027-310211748.1763488027&_gl=1*yeknj0*_gcl_au*MTQ4MTg1OTg0NS4xNzYzNDg4MDI3*_ga*MzEwMjExNzQ4LjE3NjM0ODgwMjc.*_ga_3VHBZ2DJWP*czE3NjM0ODgwMjYkbzEkZzAkdDE3NjM0ODgwMzUkajUxJGwwJGgw) for information about setting up and using the campaign creation agent.

To ground your results, enter your company's brand identity and select a default tone in the branding section of the Content Builder.

## Optimize Email Send Times

Send Time Optimization is a predictive AI feature that uses historical data to help you send emails on the days and times when your customers are most likely to open them. To use this feature in Marketing Cloud Next Growth Edition, opt in to the Global Data Model for Einstein. In Advanced edition, you can enable global models or disable them to opt out.

1. Verify that you have an identity resolution ruleset that uses Individual as the primary data model object.
    
    This ruleset must be one of the first two identity resolution rulesets that you create for Marketing Cloud Next.
2. From Setup, in the Quick Find box, enter Send Time, and select **Einstein Send Time Optimization (STO) with Global Models**.
3. Review the global model information, and click **Enable**.

Send Time Optimization needs some time to gather data and build a model that's specific to your data. To check on the model status, return to the setup page. If you disable this feature, new messages can't use it, but existing email sends still include optimized send times.

For more information about data, review [the Einstein Send Time Optimization Model Card](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_model_card_esto.htm&release=264.0.0&type=5 "In Marketing Cloud Next, Einstein Send Time Optimization analyzes the optimal time to send a message to an individual to maximize the probability of the individual engaging with the message.").

You can [build and use a data graph](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_esto_personalization_data_graph.htm&release=264.0.0&type=5 "To capture, automate, and personalize Einstein Send Time Optimization scores, set up a data graph based on the Unified Individual object.") to capture, automate, and personalize Send Time Optimization scores for your flows.

## Filter Non-Human Clicks from Your Report

Metrics Guard uses predictive AI to filter bot activity from your org's engagement metrics. It removes most clicks and opens generated by security scanner bots without filtering out legitimate visitor activity.

1. From Setup, in the Quick Find box, enter Messaging.
2. Under Email, select **Email Feature Settings**.
3. Turn on the feature.

For more information about data, review the [Einstein Metrics Guard model card](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_model_card_emg.htm&release=264.0.0&type=5 "In Marketing Cloud Next, Einstein Metrics Guard analyzes email open and click events and calculates the likelihood that each event is real. The model primarily focuses on filtering emails through large-scale email providers that open messages before the customer opens them. The model is also effective for opens and clicks from email scanners on private, corporate email servers.").

## Increase Customer Engagement with Einstein Engagement Scoring

Engagement Scoring is a predictive AI feature that uses historical data to help you increase customer engagement. It assigns individual contact-level scores to determine the most efficient way to message recipients. This feature is available only in Marketing Cloud Next Advanced Edition.

1. Verify that you have an identity resolution ruleset that uses Individual as the primary data model object.
2. From Setup, in the Quick Find box, enter Scoring, and select **Einstein Engagement Scoring**.
3. Review the information, and click **Enable**.

Engagement Scoring needs some time to gather data and build a model that's specific to your campaign. If you disable this feature, new contacts aren't scored, but previously scored contact data remains available.

For more information about data, review the [Einstein Engagement Scoring model card](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_model_card_ees.htm&release=264.0.0&type=5 "In Marketing Cloud Next, Einstein Engagement Scoring predicts email opens and clicks, subscriber retention, web conversion, and overall engagement for each individual consumer contact.").

Using Engagement Scoring with the Einstein Decision element in a flow requires configuration of a data graph. In the configuration pane of the Einstein Decision element, select any of the data graph fields as the Resource in a condition.

## Analyze Behavioral Data with Engagement Frequency

Engagement Frequency is a predictive AI feature that aggregates behavior data to determine how frequently to contact customers and improve the likelihood of customer engagement. This feature is available only in Marketing Cloud Next Advanced edition.

1. Verify that you have an identity resolution ruleset that uses Individual as the primary data model object.
2. From Setup, in the Quick Find box, enter Frequency, and select **Einstein Engagement Frequency**.
3. Review the information, and click **Enable**.

If you disable this feature, your engagement metrics are more likely to include bot activity.

For more information about data, review the [Einstein Engagement Frequency model card](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_model_card_eef.htm&release=264.0.0&type=5 "In Marketing Cloud Next, Einstein Engagement Frequency analyzes each contact’s engagement record to determine the optimal frequency for sending messages to that contact.").

Using Engagement Frequency with the Einstein Decision element in a flow requires configuration of a data graph. In the configuration pane of the Einstein Decision element, select any of the data graph fields as the resource in a condition.