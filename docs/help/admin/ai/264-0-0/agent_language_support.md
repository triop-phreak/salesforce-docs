---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99f64df17aea9448488462de0f02afadf1a037e8bb59d3d4c1ff6bc100b26ecc
title: Agentforce Language Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_language_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_language_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81617cc402f20abd7a35b5bffb3c6803736a44dc6c5d1d671aeba633e744c6d1
description: Learn about supported languages, multi-language setup, and agent testing with Agentforce Builder.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Language Support

Learn about supported languages, multi-language setup, and agent testing with Agentforce Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Adaptive language mode is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

## Agentforce Supported Languages

Languages are tested on the agent’s ability to perform standard actions and retrieve information in that language for Agentforce (Default), Agentforce Employee Agent, and Agentforce Service Agent types only. Languages in beta may have some inconsistencies when retrieving information, so plan to test your agent and review its responses carefully.

Language availability for voice-enabled agents can differ from the agentforce supported languages. For a list of supported spoken languages for voice-enabled agents, see [Language Support for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&release=264.0.0&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:60%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44636e61">Language</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44636e64">Code</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d44636e61 ">English</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>en_AU</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>en_GB</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>en_US</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Afrikaans (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">af</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Arabic (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">ar</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Armenian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">hy</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Bengali (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">bn</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Bosnian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">bs</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Bulgarian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">bg</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Catalan</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>ca</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Chinese Simplified</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>zh_CN</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Chinese Traditional</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>zh_TW</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Croatian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>hr</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Czech</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>cs</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d44636e61 ">Dutch</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>nl-NL</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>nl-BE</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Danish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>da</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Estonian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">et</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Farsi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">fa</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Finnish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>fi</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d44636e61 ">French</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>fr_CA</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>fr_FR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">German</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>de</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Greek</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">el</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Gujarati (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">gu</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Hebrew (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">he</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Hindi</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">hi</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Hungarian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">hu</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Icelandic (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">is</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Indonesian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">id</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Italian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>it</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Japanese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>ja</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Kannada (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">kn</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Kazakh (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">kk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Korean</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>ko</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Latvian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">lv</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Lithuanian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">lt</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Macedonian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">mk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Malay</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>ms</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Malayalam (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">ml</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Marathi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">mr</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Norwegian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>no</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Polish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">pl</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d44636e61 ">Portuguese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>pt_BR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>pt_PT</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Punjabi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">pa</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Romanian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">ro</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Russian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">ru</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Serbian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">sr</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Slovak (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">sk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d44636e61 ">Spanish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>es_ES</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">
              <code>es_MX</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Swedish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>sv</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Tagalog</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>tl</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Tamil (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">ta</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Te reo (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">mi</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Telugu (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">te</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Thai</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>th</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Turkish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>tr</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Ukrainian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">uk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Urdu (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 ">ur</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e61 ">Vietnamese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d44636e64 "><code>vi</code></td>

          </tr>

        </tbody>
      </table>

For instructions on adding languages to your agent, see [Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&release=264.0.0&type=5 "Change the language and tone of your agent’s messages to better suit your company’s brand.") for more information.

Thoroughly test your agent’s language settings in Agentforce Builder to ensure consistent behavior. Try changing EndUserLanguage in the Variables tab and see how your agent responds. See [Test Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&release=264.0.0&type=5 "Manually testing your agent in Agentforce Builder provides a detailed, step-by-step trace of your agent's interactions and processes. Use the Preview panel to chat with your agent, then review subagent selection, action execution, and reasoning on the Interaction Summary panel. For more details about any step, converse with the Agentforce Assistant.") for more information.

## How It Works

Agentforce architecture is designed to handle language variations by using several key variables and processes. These components ensure that your agents interpret multilingual user inputs accurately and respond in the correct language.

Agentforce uses three main language settings:

- **End User Language:** This setting represents the user's input language. Its value is explicitly defined by the agent channel (or client). How this setting is populated depends on the type of agent channel being used.
    - For agents connected to the Agentforce panel in the Lightning Experience (for example, Agentforce Employee agents), the end-user language is set from the Salesforce user's language settings for the org. See [Edit Your Language and Locale Settings](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_lang_time_zone.htm&type=5&language=en_US).
    - For agents connected to Enhanced Chat v1 (for example, Agentforce Service agents), the admin sets up a pre-chat field that determines the end-user language. See [Use Additional Languages in Enhanced Chat v1 Conversations](https://help.salesforce.com/s/articleView?id=ai.service_agent_languages.htm&release=264.0.0&type=5 "Reach more customers and employees with a multi-language agent. After you select additional languages in your agent’s language settings and set up an Enhanced Chat channel, finish setting up additional languages for your agent.").
    - For agents connected to other channels (for example, Agentforce Lead Nurturing), you can set the end-user language by using the Agent API. See [Send Agent Variables with the Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-variables.html).
- **Agent Default Language:** This is the primary or fallback language that you specify for an agent. An agent uses the default language if no language is detected at the start of a session or if the detected language isn’t supported. See [Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&release=264.0.0&type=5 "Change the language and tone of your agent’s messages to better suit your company’s brand.").
- **Agent Allowed Languages:** This is a set of secondary supported languages you specify that an agent can switch to based on language detection. See [Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&release=264.0.0&type=5 "Change the language and tone of your agent’s messages to better suit your company’s brand.").

## Adaptive Language Mode (Beta)

Adaptive language mode changes how an agent chooses a response language. The agent detects the language of each incoming message and responds in that language, including languages that aren't in the agent's Allowed Languages list. The agent can use any language its AI model supports. Without adaptive language mode, an agent responds its default language or allowed languages.

Adaptive language mode is available only in Agentforce Builder. It isn't available for voice-enabled agents. Response language, timing, and quality depend on the AI model's language detection and support.

## Example: System Messages and End User Language

When you set up your agent, you define [System Messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&release=264.0.0&type=5 "Agent-level instructions provide your agent with guidance on how to interact in all situations, including any rules it should follow. Your agent sends system messages, such as welcome and error messages, when your users begins chatting with an agent and if they encounter system errors.") for your agent. These include a Welcome Message, an Error Message, and (for Service Agents) an Escalation Message. These messages are written in a single language.

At the start of the chat session, Agentforce decides whether or not to translate the System Messages based on the three main language settings.

- If the **End User Language** matches the **Agent Default Language**, no translation occurs and the System Messages are output as initially written.
- If the settings do not match, Agentforce checks if the **End User Language** is an **Agent Secondary Language**. If it is, then Agentforce translates the System Messages into the **End User Language**.
- If the **End User Language** is neither an **Agent Default Language** nor an **Agent Secondary Language**, the **Agent Default Language** will be used. No translation occurs and the System Messages are output as initially written.

Expected Behavior:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Example</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Agent Settings</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>System Message Language</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>System Message</strong> is written in English</p>
              <p><strong>Agent Default Language</strong> set to English</p>
              <p><strong>Agent Secondary Language</strong> is empty</p>
              <p style="margin-bottom:0;"><strong>End User Language</strong> is set to French </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong>English</strong> because only English is allowed for the agent.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>System Message</strong> is written in English, </p>
              <p><strong>Agent Default Language</strong> set to English</p>
              <p><strong>Agent Secondary Language</strong> set to French</p>
              <p style="margin-bottom:0;"><strong>End User Language</strong> is set to French </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>French </strong>because End User Language is different from Agent Default
              Language, and End User Language is available as an Agent Secondary Language.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>System Message</strong> is written in French </p>
              <p><strong>Agent Default Language</strong> set to English</p>
              <p><strong>Agent Secondary Language</strong> set to French</p>
              <p style="margin-bottom:0;"><strong>End User Language</strong> is set to English </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>French</strong> because the Agent Default Language is the same as the End User
              Language.</td>

          </tr>
        </tbody>
      </table>

## Example: Language Switching with Multiple Configured Languages

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Only agents created in the [New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&release=264.0.0&type=5 "Build context-aware agents with the predictability that your business demands and the flexibility that LLMs make possible.") support Language Switching.

When an agent is configured with multiple languages, the agent prioritizes the language of the user’s input within a conversation if it’s one of the configured languages. For example, consider an agent configured with English as the default language and Portuguese and Spanish as additional languages.

- At the start of the session, the end user's language is set to English.
- The user asks a question in Spanish, and the agent responds in Spanish.
- The user then asks a question in English (in the same conversation), and the agent switches and responds in English, even though the user’s default language is Spanish.
- The user then asks a question in Portuguese (in the same conversation), and the agent switches again and responds in Portuguese.
- When the agent executes an action, action outputs are in the end user language (English) throughout the entire session. But the agent's response, which wraps around the action output, is dynamic. So it's possible to see mixed-language responses, like "Asunto: Issues with Canvas."

![In this chat transcript example, notice how the agent responds in the same language as each of the user’s questions, even when the user alternates between Spanish, English, and Portuguese.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_languages_ex1.png)

The agent respects the languages it’s configured to understand. If a user asks a question in a language the agent is not configured for, the agent may not provide an answer in that language. Instead, it explains that it can’t respond in the user’s language. For example, if a user asks a question in Italian and the agent isn’t configured to use Italian, the agent responds in Italian to explain the languages it supports.

![Unsupported Language Handling: The user asks in Italian, “What is my last open case?” The agent replies in Italian, but only to say, “I’m sorry, but I can only answer in English, Portuguese, or Spanish. Could you repeat your question in one of these languages?”](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_languages_ex2.png)

This behavior ensures the agent is responsive to the immediate language of the user’s message, while also maintaining boundaries for languages it isn’t set up to handle.

#### See Also

- [Agentforce Considerations](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&release=264.0.0&type=5 "Carefully review the support, limits, and considerations for AI agents.")
- [Supported Languages in Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&release=264.0.0&type=5 "A prompt template can use any language that Prompt Builder offers. Supported languages are optimized for business-appropriate phrasing and are integrated with the Einstein Trust Layer to use its data masking and toxicity scoring features.")
- [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&release=264.0.0&type=5 "The Einstein Trust Layer detects and masks sensitive data such as personally identifiable information (PII) for multiple regions and languages.")