---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 977821dd287dbce7d77467b28428eda05b5c9fb36daf587ffe1dc97bba221faa
title: Update Language Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_setup_tone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 204cfe1d0910ade182bb424efbf56deb121b38e030868a32fc572520ad1d81f7
description: Change the language and tone of your agent’s messages to better suit your company’s brand.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Update Language Settings

Change the language and tone of your agent’s messages to better suit your company’s brand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137375e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137375e81 ">To define language settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137375e81 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Use Additional Languages in Enhanced Chat Conversations](https://help.salesforce.com/s/articleView?id=ai.service_agent_languages.htm&release=264.0.0&type=5 "Reach more customers and employees with a multi-language agent. After you select additional languages in your agent’s language settings and set up an Enhanced Chat channel, finish setting up additional languages for your agent.")
- [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&release=264.0.0&type=5 "To use Agentforce Service Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.")
- [Agentforce (Default) Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_default_considerations.htm&release=264.0.0&type=5 "To use Agentforce (Default), consider supported functionality, usage, limits and allowances, and more.")
- [Agentforce Considerations](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&release=264.0.0&type=5 "Carefully review the support, limits, and considerations for AI agents.")

## Update Language Settings

Choose which languages your agent allows. Language settings define the language of your agent's conversational responses.

1. From the Agents list in the Agentforce Studio app, open the agent you want to add or edit language support for.
2. If there are multiple versions of your agent, from the header in Agentforce Builder, select the agent version you want to edit.
3. In the Explorer panel, open **Settings** and click **Languages**.
4. Select a **Default Language** for your agent.
5. To add languages in the Allowed Languages section, select a language you want to add, then click the right arrow to move it to the **Allowed Languages** column.
6. To have your agent detect the language of each incoming message and respond in the same language, turn on adaptive language mode. Your agent can use any language its AI model supports, including languages that aren't in the Allowed Languages list.
7. Save your agent.

## Update Language Settings in the Legacy Builder

Change the language and tone of your agent’s messages to better suit your company’s brand.

Tone is how an agent expresses your brand personality in messages through things like word choice, punctuation, and sentence structure. You have three tone options.

- Formal: polished and professional
- Neutral: unbiased and nonevaluative
- Casual: relaxed and informal

If your company tone is more formal, such as used in a financial institution, you can set the language to reply in a formal tone. Conversely, if your company tone is informal, like used in a gaming company, use the casual tone and better match the overall feel of your company.

See [considerations documentation for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&release=264.0.0&type=5 "Learn about agent types and default templates for specific clouds and common use cases.") for supported languages and locales and related considerations, as well as [considerations for language support for Agentforce overall](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&release=264.0.0&type=5 "Carefully review the support, limits, and considerations for AI agents.").

1. From Setup, in the Quick Find box, enter Agent, and then select **Agentforce Agents**.
2. Click the name of your agent. Then click **Open in Builder**.
3. Click the **Language Settings** tab. Select a tone for your agent. By default, your agent’s tone is casual. If your agent supports multiple languages, you can specify a default language and select more languages.
4. To apply your changes, restart your preview conversation. This step also allows you to check if the tone is right for your company.

To use multiple languages with Agentforce Service agents, connect your agent to an Enhanced Chat channel and [follow these additional steps](https://help.salesforce.com/s/articleView?id=ai.service_agent_languages.htm&release=264.0.0&type=5 "Reach more customers and employees with a multi-language agent. After you select additional languages in your agent’s language settings and set up an Enhanced Chat channel, finish setting up additional languages for your agent.").