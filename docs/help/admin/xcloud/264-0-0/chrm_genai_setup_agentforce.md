---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c8e1ba8b350b849b2bed2faf79d944d4e4f5974b247f5b0bb33083608988547
title: Set Up Agentforce in Channel Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_genai_setup_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_genai_setup_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 084df6253e09abacaf7161bd530775202bac82ef979c88af6f64989d751e4eaa
description: Build trusted, intelligent AI agents for your channel revenue operations with Agentforce. Create a new agent or enable an Agentforce template, define capabilities such as rebate management and payout processing, and tailor topics and actions to complete your setup.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up Agentforce in Channel Revenue Management

Build trusted, intelligent AI agents for your channel revenue operations with Agentforce. Create a new agent or enable an Agentforce template, define capabilities such as rebate management and payout processing, and tailor topics and actions to complete your setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing and Agentforce 1 Automotive Editions. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25700e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25700e72 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25700e72 ">
              <p>Manage AI Agents AND the required permissions for your agent type </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) and [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).

1. Enable Manufacturing Generative AI.
    1. From Setup, in the Quick Find box, enter Manufacturing Generative AI, and then select **Manufacturing Generative AI**.
    2. Turn on Manufacturing Generative AI.
2. Assign the [required permission sets](https://help.salesforce.com/s/articleView?id=xcloud.chrm_genai_agentforce_permissions.htm&release=264.0.0&type=5 "Review the permissions and licenses that you must enable to set up and use Agentforce for Channel Revenue Management.") to users.
3. [Manage topics for your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&type=5&language=en_US). Topics help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. You can add standard topics to an agent from the asset library and create custom topics.
4. [Manage actions for your agent topics.](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_add.htm&type=5&language=en_US) Actions help agents use Salesforce Platform capabilities, such as flows, prompt templates, Apex, and APIs. You can add actions to topics, create custom actions, and customize standard actions.
5. [Define variables](https://help.salesforce.com/s/articleView?id=ai.agent_variables.htm&language=en_US) to control how your agent uses topics and actions and to provide more information about a conversation.
6. [Create an agent from a template](https://help.salesforce.com/s/articleView?id=ai.agent_setup_type.htm&type=5&language=en_US). All Agentforce templates currently available for Channel Revenue Management are Agentforce Employee Agent (AEA) templates. Use these predefined agent templates in Channel Revenue Management to support your business operations.
7. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US)