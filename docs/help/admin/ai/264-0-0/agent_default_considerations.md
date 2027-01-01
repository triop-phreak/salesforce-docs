---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb18ea512ead8ee48df65b885a9be98d4517d2910041b20618059dbe85a6308
title: Agentforce (Default) Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_default_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_default_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45540d0a45ffcb8fa2cd4c9e44b3141a3416a46111a01a60bafbe2d683a88f0a
description: To use Agentforce (Default), consider supported functionality, usage, limits and allowances, and more.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce (Default) Considerations

To use Agentforce (Default), consider supported functionality, usage, limits and allowances, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Starting June 17, 2025, Agentforce (Default) will not include new features or improvements and isn’t available in new Salesforce environments. We recommend migrating to Agentforce Employee agent for continued enhancements and support. If you plan to transition to Agentforce Employee agent or make related license changes, complete the migration of your existing Agentforce (Default) agents in advance to avoid potential disruption in agent availability. If you can't complete the migration in advance, you can create new agents after the transition, which can involve some downtime. See [Migrate from Agentforce (Default) to Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.migrate_agentforce_default_to_aea.htm&type=5&language=en_US).

## Language and Locale Support

Agentforce (Default) can generate responses in these languages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

Enhanced language support for Agentforce (Default) is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

This list is for languages supported by Agentforce. For a list of languages supported by the Salesforce platform as a whole, see [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:60%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16016e110">Language</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16016e113">Code</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d16016e110 ">English</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>en_AU</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>en_GB</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>en_US</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Afrikaans (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">af</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Arabic (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">ar</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Armenian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">hy</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Bengali (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">bn</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Bosnian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">bs</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Bulgarian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">bg</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Catalan</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>ca</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Chinese Simplified</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>zh_CN</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Chinese Traditional</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>zh_TW</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Croatian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>hr</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Czech</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>cs</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16016e110 ">Dutch</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>nl-NL</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>nl-BE</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Danish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>da</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Estonian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">et</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Farsi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">fa</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Finnish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>fi</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16016e110 ">French</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>fr_CA</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>fr_FR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">German</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>de</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Greek</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">el</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Gujarati (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">gu</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Hebrew (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">he</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Hindi</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">hi</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Hungarian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">hu</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Icelandic (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">is</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Indonesian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">id</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Italian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>it</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Japanese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>ja</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Kannada (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">kn</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Kazakh (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">kk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Korean</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>ko</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Latvian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">lv</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Lithuanian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">lt</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Macedonian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">mk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Malay</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>ms</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Malayalam (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">ml</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Marathi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">mr</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Norwegian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>no</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Polish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">pl</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16016e110 ">Portuguese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>pt_BR</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>pt_PT</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Punjabi (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">pa</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Romanian</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">ro</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Russian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">ru</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Serbian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">sr</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Slovak (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">sk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16016e110 ">Spanish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>es_ES</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">
              <code>es_MX</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Swedish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>sv</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Tagalog</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>tl</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Tamil (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">ta</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Te reo (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">mi</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Telugu (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">te</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Thai</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>th</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Turkish</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>tr</code></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Ukrainian (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">uk</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Urdu (Beta)</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 ">ur</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e110 ">Vietnamese</td>

            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e113 "><code>vi</code></td>

          </tr>

        </tbody>
      </table>

See [Agentforce Considerations](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&release=264.0.0&type=5 "Carefully review the support, limits, and considerations for AI agents.") for additional language and locale support considerations.

## Supported Large Language Model

Agentforce (Default) supports OpenAI GPT-4o for reasoning engine calls. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US).

## Einstein Trust Layer Service Support

Agentforce (Default) supports these Trust Layer services.

 
| Einstein Trust Layer service | Description |
| --- | --- |
| Zero Data Retention Policy | Einstein Trust Layer uses a zero-data retention policy, so no data is stored or used for model training by third-party LLMs. Customers’ use of other features including agents may result in data storage. For more information, contact your Salesforce account executive. |
| Dynamic Grounding with Secure Data Retrieval | Relevant information from trusted company data, your knowledge base, or other sources you configure, is used to answer a question. |
| Prompt Defense (System policies and prompt injection detection) | System policies help limit hallucinations and decrease the likelihood of unintended or harmful outputs by the LLM. |
| Toxicity Detection | Potentially harmful LLM responses are detected and flagged. |
| Audit and Feedback | Prompts, responses, and trust signals are logged and stored in Data 360, giving you visibility into the results of each user interaction. Feedback can be used for improving instructions, prompt templates, and more. |

Data masking through the Einstein Trust Layer is disabled to improve the performance and accuracy of agents. See [Trust and Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&release=264.0.0&type=5 "With Salesforce, it’s easy to build safe AI agents because agents are designed to help mitigate the risks associated with generative AI technology.").

## Agentforce (Default) and Einstein Requests Usage

Einstein Requests is a usage metric for generative AI. The use of generative AI capabilities, in either a production or sandbox environment, consumes Einstein Requests and possibly Data 360 credits. To learn more, see [Generative AI Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&type=5&language=en_US).

Agentforce (Default) is a consumption-based product that uses Einstein and stores and processes data using Data 360. Agentforce (Default) consumes credits used for billing based on your usage of the feature.

## Other Considerations

Agentforce (Default) is supported in employee channels, including the Agentforce panel in Lightning Experience, Slack, the Salesforce mobile app, the Field Service mobile app, and Sales Cloud Everywhere.

- Conversation history applies to the current session only. Messages from up to the most recent six turns, including agent and user messages, are used as context. To keep the context focused on CRM use cases, messages such as “hello” aren’t included.
- Agentforce (Default) sessions are specific to a browser tab. A new session is started when a user refreshes their browser tab or opens Agentforce (Default) in another tab.
- For any user request that returns a list, an agent shows up to 50 records when the user selects **View More**, even if the number of records is larger than 50. The 50 records are shown in a record page, not in the agent conversation.
- If a supported agent action is triggered by a user’s request, Agentforce (Default) is aware of which page the user is on. Sometimes the agent maintains the previous page’s context when you update fields or switch between records in a conversation.
- Agentforce (Default) can’t make proactive suggestions. Users must enter a request or ask a question to start a conversation with the agent.

#### See Also

- [Agentforce Considerations](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&release=264.0.0&type=5 "Carefully review the support, limits, and considerations for AI agents.")