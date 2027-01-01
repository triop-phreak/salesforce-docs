---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd58cc9c973853a0b2fc465bff56183adfb72b7e3bc3d33a095cfbb680bd142f
title: Configure Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab311fa6172a9cea1437f08bcb8277f124e5076e4d3fd7a322a08c4485850f8f
description: Before you can use the Setup agent, you must enable Setup with Agentforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Configure Setup with Agentforce

Before you can use the Setup agent, you must enable Setup with Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84540e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84540e75 ">To enable Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84540e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84540e75 ">To use Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84540e75 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">View permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US) if it isn’t already enabled. Wait for Data 360 setup to finish before you continue. When Data 360 setup is finished, you see the “Your Home Org Details” heading on Data Cloud Setup Home.
2. If you haven’t already, [enable generative AI in your org](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
3. If you previously created an agent by using the [Agent for Setup tile](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/setup_agent_original.pdf) or Enhanced Agent For Setup (Pilot) tile, delete this agent on the Agentforce Agents Setup page before you continue.
4. From Setup, in the Quick Find box, enter Setup with Agentforce, and then click **Setup with Agentforce**.
5. Click **Get Started**.
6. Complete the prerequisites.
7. **Turn on Setup with Agentforce**.
8. Assign yourself and all admins who will use Setup with Agentforce the required permissions. See [Grant Permissions to Use Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&release=264.0.0&type=5 "Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent."). Admins must refresh their browser for the newly assigned permissions to take effect.
9. Optionally, turn on [**Enhanced Conversation Recommendations**](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_personalization.htm&release=264.0.0&type=5 "By default, Setup with Agentforce conversation recommendations are personalized using your Setup Audit Trail and your Setup agent conversations. To improve your recommendations in searches and agent conversations, turn on Enhanced Conversation Recommendations. This feature collects your page views, CRUDs (create, read, update, and delete actions), and other runtime data, and then exports your insight to Data 360 and the personalization layer to improve Setup agent recommendations.") for Setup with Agentforce. Assign **Collect User Engagement Data for Insight Calculation** to your chosen admins.

Unlike other agent types, the Setup agent created under Setup with Agentforce isn’t visible or able to be customized in Agentforce Builder. You aren’t required to select which topics and actions are added to the agent, as all supported functionality is enabled by default.