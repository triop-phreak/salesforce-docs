---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96987b9ca1784c5a2205a1f55a15f20fdebc747194d03f336024f6dd03b5e14a
title: Dynamic Plan Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_dp_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c03aba5344513ece1ecc58054754db8e5d76a6a9ddcc540639d76b2098dbc73
description: Learn how and when Service Assistant translates dynamic plans.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Dynamic Plan Translation

Learn how and when Service Assistant translates dynamic plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_dp_translation__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_dp_translation__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice</td>

        </tr>
      </tbody>
    </table>

- [Translation Support and Language Settings](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5)
- [How Service Assistant Chooses the Language](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5)
- [Language Selection Examples](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5)
- [How Service Assistant Component Content Is Translated](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5)
- [Knowledge Grounding and Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5)
- [Transcript Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5)

## Translation Support and Language Settings

Service Assistant for Case, Messaging, and Voice can show dynamic plans in the service rep's language, based on the language settings you configure for the agent in Agentforce Builder. See [Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&type=5&language=en_US).

Dynamic plan translation is supported only for Service Assistant agents in the new Agentforce Builder. These include agents that you create in the new builder from the Service Assistant agent template and agents that you migrate from the legacy builder with the migration tool.

![The Service Assistant component showing a dynamic plan in Spanish for a service rep whose language is Spanish. The component name, steps, and chat box are also in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation.png)

Three settings determine which language Service Assistant uses. You set the Agent Default Language and the Agent Allowed Languages in the agent's Language settings in Agentforce Builder. The third setting comes from the service rep. Service Assistant generates plan steps in the service rep's Salesforce user language when it's an allowed language. If that language isn't set as an allowed language, Service Assistant always generates the plan steps in the Agent Default Language. Service Assistant supports only the languages listed in [Agentforce Language Support](https://help.salesforce.com/s/articleView?id=ai.agent_language_support.htm&type=5&language=en_US).

  
| Setting | What It Is | Where It's Set |
| --- | --- | --- |
| Agent Default Language | The language that Service Assistant uses for the plan when a service rep's language isn't an allowed language. English by default. | The agent's Language settings in Agentforce Builder |
| Agent Allowed Languages | The additional languages that Service Assistant can translate plans into. | The agent's Language settings in Agentforce Builder |
| End User Language | The language that the service rep uses in Salesforce. | The service rep's Salesforce language settings |

Translation Considerations

- Unlike other Agentforce agents, which respond in the language that users type, Service Assistant never uses the language that the rep types in the agent chat.
- If the rep's language isn't an allowed language, Service Assistant doesn't explain that it can't respond in that language. It automatically defaults to the Agent Default Language.
- In the Language Setting section of the Agentforce Builder, all languages are listed as beta, which follows the standard Agentforce status. Dynamic plan translation for Service Assistant is generally available. However, it uses the Agentforce language feature, which is available as a beta feature.
- Agentforce Builder lists only parent languages, like French. It doesn't list regional variants, like French (Canada). When you choose a parent language as an allowed language, Service Assistant supports its regional variants, according to the languages that Agentforce supports. For example, if a service rep's language is French (Canada) and French is an allowed language, Service Assistant uses French (Canada). See [Agentforce Language Support](https://help.salesforce.com/s/articleView?id=ai.agent_language_support.htm&type=5&language=en_US).
- Translation of dynamic plans doesn’t draw down Flex Credits or Data Cloud Credits.

## How Service Assistant Chooses the Language

What Service Assistant does with the language depends on what happens in the plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107126e228">When</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107126e231">What Service Assistant Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e228 ">A plan starts</td>

            <td data-label="What Service Assistant Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e231 ">Service Assistant reads the language setting of the service rep who starts the
              plan. If that language is an allowed language, Service Assistant shows the plan in
              that language. Otherwise, it shows the plan in the Agent Default
              Language.</td>

          </tr>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e228 ">A plan updates, such as when a case grounding field updates or a new customer
              message is added to the chat session or voice call transcript</td>

            <td data-label="What Service Assistant Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e231 ">The language stays the same. New steps are in the current language.</td>

          </tr>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e228 ">Multiple service reps work on the same record, or a new service rep joins or
              takes over the record</td>

            <td data-label="What Service Assistant Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e231 ">The language stays the same. Every rep sees the plan in its current language,
              even if a rep's language setting is different. The plan doesn't change.</td>

          </tr>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e228 ">A service rep sends a message in the agent chat</td>

            <td data-label="What Service Assistant Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d107126e231 ">
              <p>Service Assistant reads the language setting of the rep who sent the message.
                If that language is an allowed language and differs from the current language,
                Service Assistant switches to it for the response and all later steps.</p>
              <p style="margin-bottom:0;">Earlier
                plan content stays in its original language. Service Assistant doesn't translate
                it.</p>
            </td>

          </tr>
        </tbody>
      </table>

The plan has one language at a time, shared by every service rep working on the case, messaging session, or voice call. If one rep's chat message changes the language, all other reps see the new language too. Because Service Assistant doesn't translate earlier plan content, a plan can show several languages.

In this example, a plan starts in Spanish. A service rep whose language is French, which is also an allowed language, sends a message in Spanish in the agent chat (left image). The status indicator and the agent response are in French, because Service Assistant uses the rep's language setting, not the language of the message (right image). The earlier steps stay in Spanish.

![The Service Assistant component before and after a service rep sends a message. On the left, the rep sends a chat message in Spanish and the status indicator appears in French. On the right, the agent response is in French and the earlier steps are in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation_mixed.png)

Because Service Assistant follows the rep's language setting, it doesn't support Adaptive Language Mode. In Agentforce Builder, Adaptive Language Mode (beta) lets an agent respond in any language its AI model supports, including languages that aren't listed in Allowed Languages. Dynamic plans respond only in the Agent Default Language and the Agent Allowed Languages. See [Agentforce Language Support](https://help.salesforce.com/s/articleView?id=ai.agent_language_support.htm&type=5&language=en_US).

## Language Selection Examples

These examples show how the language rules work in common situations. They aren't exhaustive. Each scenario lists the Agent Default Language, the Agent Allowed Languages, and the language of each service rep.

**Example 1: Another service rep joins the record**

- **Settings:** Agent Default Language: French. Agent Allowed Languages: German.
- **Scenario:** Service rep A, whose language is French, starts a plan. Service rep B, whose language is German, then joins the record.
- **Result:** The plan stays in French for service rep B, because Service Assistant doesn't translate the plan for a rep who joins. Component labels and other UI text show in German for service rep B, because they follow each rep's own language.
- **Scenario:** Service rep B, whose language is German, sends a message in the agent chat.
- **Result:** The response and all later steps are in German, because German is an allowed language. Earlier steps stay in French. Service rep A also sees the response and later steps in German.

**Example 2: A service rep types in a different language**

- **Settings:** Agent Default Language: French. Agent Allowed Languages: German.
- **Scenario:** A service rep whose language is French starts a plan, then sends a message in German in the agent chat.
- **Result:** The plan stays in French, because Service Assistant uses the rep's language setting (French), not the language of the message (German).

**Example 3: The service rep's language isn't an allowed language**

- **Settings:** Agent Default Language: French. Agent Allowed Languages: none.
- **Scenario:** A service rep whose language is German starts a plan.
- **Result:** The plan is in French, because German isn't an allowed language. The component UI text still shows in German, because it follows the rep's language.
- **Scenario:** The same service rep sends a message in German in the agent chat.
- **Result:** The response is in French, because German isn't an allowed language, even though the rep wrote the message in German.

**Example 4: The plan generates a new step**

- **Settings:** Agent Default Language: French. Agent Allowed Languages: German.

_Case_

- **Scenario:** A service rep whose language is German starts a plan, so the plan is in German. A field or object that you set in your grounding configurations is updated. This generates a new step. No one sends a message in the agent chat.
- **Result:** The new step is in German, because a record update doesn't change the language.
- **Scenario:** A service rep whose language is French joins the record. Then a grounding field or object is updated and creates a new step. No one sends a message in the agent chat.
- **Result:** The new step stays in German, because Service Assistant doesn't translate the plan for a rep who joins the record.

_Messaging and voice_

- **Scenario:** A service rep whose language is German starts a plan, so the plan is in German. The customer sends a new message in the conversation, which generates a new step.
- **Result:** The new step is in German, because a new customer message doesn't change the language.
- **Scenario:** A service rep whose language is French joins the messaging session or voice call. Then a new message shows in the chat or transcript, which generates a new step. No one sends a message in the agent chat.
- **Result:** The new step stays in German, because Service Assistant doesn't translate the plan for a rep who joins the session or call.

## How Service Assistant Component Content Is Translated

Plan steps are only one part of what the Service Assistant component shows. Other content, such as status indicators, actions, and agent capabilities, translates differently.

**Component UI text**

The component UI text is the text built into the Service Assistant component, such as the component name, buttons, headings, chat box, tooltips, and hover text.

The component UI text is translated into the service rep's language, according to [Service UI Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_language_support_ui.htm&type=5&language=en_US). If that language isn't an allowed language, the component UI text shows in the service rep's language, while the plan steps show in the Agent Default Language.

**Status indicators**

Status indicators are messages that let service reps know Service Assistant is active, such as "Service Assistant is working on it...". See [Status Indicator Behavior for Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5 "Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.").

Status indicators are translated into the service rep's language when that language is an allowed language. Otherwise, they show in the Agent Default Language.

![The Service Assistant component in French. The status indicator reads "L'assistant de service s'en occupe...", which means "Service Assistant is working on it...".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation_indicator.png)

**Plan summary**

The plan summary provides an overview of the customer's issue and an overview of the coming plan steps. Case and messaging show it by default unless you choose to skip it. Voice always skips the summary and immediately shows the first step of the plan. See [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.").

The plan summary isn't translated. The summary is always in English, and only the UI labels on the summary card are translated.

![The Service Assistant component in Spanish showing a plan summary. The card heading and the Plan de servicio disponible label are in Spanish, but the summary text and steps are in English.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation_summary.png)

**Plan steps**

Plan steps are the step-by-step guidance that Service Assistant gives service reps as the record updates.

Plan steps are translated into the service rep's language when that language is an allowed language. Otherwise, they're in the Agent Default Language.

![The Service Assistant component showing a dynamic plan in Spanish for a service rep whose language is Spanish. The component name, steps, and chat box are also in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation.png)

**Actions**

Actions surface as plan steps that Service Assistant runs automatically or that service reps must confirm. Actions are partly translated. The message that comes with the action and the buttons are in the service rep's language. The action label and the input labels aren't translated. They're shown in the Agent Default Language or English. In this example, the message and the **Confirmar** and **Cancelar** buttons are in Spanish, but the input label, Traveler Name, stays in English.

![An action confirmation card in the Service Assistant component. The message and the Confirmar and Cancelar buttons are in Spanish, but the input label, Traveler Name, is in English.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation_action.png)

**Knowledge in steps and article citations**

Service Assistant pulls information from your knowledge articles and cites the articles used at the bottom of each plan step. How translation occurs for knowledge content depends on your retriever type.

- When using the standard Knowledge data type, Service Assistant uses only articles in the same language as the step. The step content and the citation titles are in that language.
- With a custom retriever, Service Assistant can also use articles in other languages. The step is still in the current language, but a citation title appears in the language of its article, so it can differ.

See [Knowledge Grounding and Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5).

**Custom Lightning types**

Custom Lightning types (CLTs) show action results, such as cards and forms. Custom Lightning types are metadata that aren't translated into the service rep's preferred language by default. They're shown in either the Agent Default Language or English. To translate CLTs into a rep's preferred language, see [Translate Metadata](https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms.htm&type=5&language=en_US).

**Case Catch-Up and Insights**

Case Catch-Up and Insights provides AI-generated summaries of the customer engagement, associated account, sentiment, and case health score.

Case Catch-Up and Insights is translated into the languages that Prompt Builder supports. If the service rep's language isn't supported by Prompt Builder, the card is in English. See [Prompt Builder Supported Languages](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&type=5&language=en_US).

![The Service Assistant component in Spanish showing a Case Catch-Up and Insights card. The card headings and text are in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ccui_translate.png)

**Service Replies**

Service Replies are AI-suggested replies for messaging sessions.

Service Replies are translated into the languages that Real-Time Translations supports. If the service rep's language isn't supported, the card is in English. This doesn't depend on the agent's language settings.

![A messaging conversation in Spanish next to the Service Assistant component. The Service Replies card shows a suggested reply in Spanish, while the Post and Edit buttons are in English.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sr_translate.png)

**Conversation Catch-Up**

Conversation Catch-Up is an AI-generated summary of an in-progress messaging session or voice call that appears when a service rep joins.

Conversation Catch-Up isn't translated. The card is always in English.

## Knowledge Grounding and Translation

Service Assistant grounds its responses in your knowledge articles when a user enters a message in the agent chat and when Service Assistant creates a plan step automatically from the latest record data.

The type of retriever determines which articles Service Assistant can use. A standard knowledge ADL uses only articles in the same language as the step. A custom retriever can also use articles in other languages, but the step is still in the language that Service Assistant chose.

**Standard knowledge ADLs**

Standard knowledge ADL retrievers return only articles in the language that Service Assistant chose for the step. That's the service rep's language when it's an allowed language. Otherwise, it's the Agent Default Language.

If an article isn't in the chosen language, Service Assistant doesn't use it. For example, when the rep's language is an allowed language, Service Assistant doesn't use articles in the Agent Default Language. To ground steps for reps in a language, you need articles in that language.

In this example, the agent uses a standard knowledge ADL and the cited article is only in English. The English rep's steps use and cite the article (left image). The French rep's response says in French that the documents don't cover the question, and it shows no sources (right image). To ground the French rep's steps, the article must be in French.

![Two Service Assistant components side by side. On the left, in English, a response about travel entry requirements lists one knowledge article under Sources. On the right, in French, the response says that the documents don't cover the entry requirements, and no sources appear.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation_article.png)

**Custom retrievers**

Custom retrievers return articles in all languages. Service Assistant uses the articles that best match what it's looking for, so a retriever can return an article in another language. Whether it returns one depends on how well the article matches, so results can vary.

When a retriever returns an article in another language, Service Assistant uses its content as grounding and cites it. The step is in the language that Service Assistant chose, not the article's language. For example, a Spanish-speaking rep gets a Spanish step that is grounded in an English article. The citation title stays in the article's language. If the retriever doesn't return an article, Service Assistant doesn't use it. For the most consistent results, have articles in every language that your service reps use.

To limit results to certain languages, add a language filter to the retriever.

## Transcript Translation

In Service Assistant for Messaging, Service Assistant translates the conversation transcript separately from the plan and the component.

- If Real-Time Translations is enabled, the transcript is translated into the service rep's language, according to the languages that [Real-Time Translations](https://help.salesforce.com/s/articleView?id=service.real_time_translations_considerations.htm&type=5&language=en_US) supports.
- Plan steps, agent responses, and component text are translated as this article describes, based on the service rep's language and the agent's language settings. Real-Time Translations doesn't affect them.

Because the transcript and the plan use different language support, a service rep can see them in different languages. This happens in these situations:

- Real-Time Translations isn't enabled. The transcript stays in the language that the customer uses. The plan and component still appear in the service rep's language when that language is an allowed language.
- Real-Time Translations supports a language that Agentforce doesn't. The transcript appears in the service rep's language, but the plan appears in the Agent Default Language, because the service rep's language isn't an allowed language.

In Service Assistant for Voice, voice transcripts aren't translated. They appear in the language of the call transcription, which you set in your telephony provider's configuration. The plan steps and component text still follow the service rep's language and the agent's language settings.