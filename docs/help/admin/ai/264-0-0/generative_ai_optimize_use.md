---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c40d4c4f8f6011f3d19c95fa1ccec8f88e1bd16efbd338658b60e5ff00c904f
title: Review Sessions and Intents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_optimize_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a36b1f7353ecdd0b77ec3623c3881d487e56e92f0e7ca44214364fb04b495710
description: Use the Sessions & Intents page to filter sessions, review quality scores, and find the interactions to improve.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Review Sessions and Intents

Use the Sessions & Intents page to filter sessions, review quality scores, and find the interactions to improve.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Intent generation, clustering, and tagging are available in sandbox and Data Cloud One orgs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission" summary="User Permissions"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Access and view Agentforce Optimization</td><td class="slds-cell-wrap" style="vertical-align:top;">Assign the Access Agentforce Optimization and Data Cloud User permission sets.</td></tr></tbody></table>

Agentforce Observability helps you analyze both voice and chat sessions, view raw and processed session data, filter by modality, and track quality scores to improve your agent's performance.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important If sessions and intents aren't available, make sure that **Agentforce Session Tracing** is turned on. From Setup, in the Quick Find box, enter Einstein Audit, Analytics, and Monitoring Setup, and then select **Einstein Audit, Analytics, and Monitoring Setup**. **Observability Intent Clustering** turns on with Session Tracing. For setup instructions, see [Turn On Agentforce Session Tracing and Observability Intent Clustering](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing. Observability Intent Clustering turns on automatically and categorizes user interactions by intent. Then install Agent Analytics, and turn on optional features.").

In Agentforce Studio, open **Sessions & Intents** to review and improve session behavior.

## Work with the Sessions & Intents Page

Go to the Sessions & Intents page to filter, analyze, and export session data for both voice and chat interactions.

The page provides tools to analyze your agent's interactions. Key metrics populate the columns, including Intent Summary, Response Summary, Intent Tags, Quality Score, and the actions the agent performed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Email sessions that are created in real time aren't shown in the Sessions & Intents table, and they aren't included in the analysis.

**Sessions and Intents Page**

![Sessions and Intents page showing filters and the session table with session outcome, intent summary, and response quality score](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_sessions_intents.png)

- Filter sessions by modality to view Voice, Chat, or All Modalities.
- Filter sessions by time frame for the last 24 hours.
- Review Average Agent Response Latency, the average time from the end of the user's message to the start of the agent's response. This is the headline latency metric on the session-level view. The table column and filter are hidden by default.
- Download transcripts for all sessions currently filtered in the table.
- Review Responded in for Chat and Voice sessions, the time from the end of the user's message to completion of the agent's response.

## Use Saved Views

Save a set of columns and filters, and then apply the same layout when you analyze your agents.

Saved views keep a set of columns and filters so you apply them consistently when you analyze your agents.

Use the views menu to switch between the default view, your private views, and shared views.

Edit a saved view at any time by adding or removing columns. When you switch to a different agent, the view keeps its columns.

Filters apply only to the agent you set them on. When you switch to a different agent, the saved view loads for the new agent without those filters.

## Understand How Intents Are Generated and Clustered

Open the Processed Sessions tab and review specific intents to identify patterns and opportunities in your agent's interactions.

The table shows Intent Summary, Response Summary, Intent Tags, Quality Score, and the actions the agent performed for each interaction. Review intents and their performance in the **Session Trace** on the session page.

For how intents are generated, clustered, and tagged, see [How Intent Generation and Clustering Works](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_intent_use.htm&release=264.0.0&type=5 "Review how Agentforce Observability generates, clusters, and tags intents from closed agent sessions.").

## Debug from the Session Page

Open a session to see what happened during the conversation and identify areas for improvement.

Select a session to open the session page. The session page shows the conversation between the user and your agent. Use it to investigate and fix issues.

The session page lists the knowledge sources the agent used for the response, including Salesforce Knowledge articles and external sources, under **Sources**. Use the list to confirm which content supported the response.

**Session Page with Sources**

![Voice session page with the Sources panel open, listing a Knowledge article and another source used for the response](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_session_sources.png)

The session page shows **Average Agent Response Latency**, the average time elapsed from the end of the user's message to the start of the agent's response. Chat and Voice sessions also show **Responded in**, the time from the end of the user's message to completion of the agent's response.

**Session Page Overview**

![Chat session page showing the session log, session flow, channel, duration, and evaluations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_session_page.png)

Use the **Interaction Summary** for a concise view of the interaction, and then open the **Trace** tab to follow what happened in order. Tracing shows a time-ordered record of processing steps and their duration. Use it to see where work ran, how long each part took, and where to look when behavior or performance doesn't match what you expect.

When a user initiates a request, the agent analyzes intent and runs the sequence of actions configured to handle it. The trace reflects that work as distinct steps, for example intent handling, subagent routing, filters, retrievals, variable updates, and action execution. Compare what appears in the UI with what you defined in Agentforce Builder. Admins can configure subagents with specialized actions, including delegation to other agents in single-org, multi-agent setups. When delegation occurs, expand the trace step where the subagent was invoked to review nested steps.

**Session Page with Interaction Summary and Trace**

![Session page with Interaction Summary and Trace tab showing ordered processing steps and timing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_trace.png)

For sessions that are still active or that haven't completed the intent pipeline, the page shows a Session processing in progress banner. Select the **Trace** tab to view the full **Session Trace**.

**Unprocessed Session View**

![Unprocessed session showing chat session trace with Interaction Summary and Trace tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_chat_unprocessed.png)

After processing completes, the session trace shows intents with quality score indicators. Select an intent to view performance metrics, triggered subagents and actions, and quality score reasoning.

**Processed Session View**

![Processed session showing chat session trace with intents, quality scores, and detailed intent metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_chat_processed.png)

The **Session Outcome** column shows how each session ended. For the outcome values and the order they're assigned, see [Review Agent KPIs](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_use.htm&release=264.0.0&type=5 "Review agent KPIs in the Agent Analytics dashboards in Agentforce Studio to see how your agents perform across sessions.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Earlier **Session Outcome** values used event-based signals. Sessions recorded before Session Outcome was introduced show `NOT_SET`. Current values use large language model (LLM) scoring for classification.

**Deflection Score** is a rating from 1 through 5 of whether the user's primary goals were achieved by the end of the session. A score of 1 means not achieved, and a score of 5 means fully achieved. **Abandon Score** is a TRUE, FALSE, or Unsure evaluation of whether the user disengaged due to dissatisfaction or an unresolved issue. Both scores include an explanation of how the outcome was reached, visible when you open an individual session. Use the explanation to understand borderline outcomes and decide whether to adjust the scorer prompt.

To customize how Deflection and Abandonment are evaluated for your business context, see [Evaluate Agent Sessions with Scorers](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&release=264.0.0&type=5 "Scorers evaluate completed agent sessions for quality and business outcomes, using standard scorers or custom prompt templates.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Standard large language model (LLM) calls for Deflection and Abandon scoring aren't billed against Data 360 credits. Historical data from earlier event-based scoring is preserved.

To review calculated fields for reporting and dashboarding, see [Agentforce Observability Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&release=264.0.0&type=5 "Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.").

## Drill into Voice Sessions

Drill into voice sessions to listen to recordings and analyze voice-based interactions.

Agentforce Observability supports voice agents. Open a voice session and listen to the recording with the integrated audio player on the session page.

Watch the [Optimize Voice Agents in Agentforce (English only)](https://salesforce.vidyard.com/watch/gHP6eTSAmRWEgWn6rnJiD6) video to learn how to analyze and improve voice agent interactions.

[](https://salesforce.vidyard.com/watch/gHP6eTSAmRWEgWn6rnJiD6)

[![Optimize Voice Agents in Agentforce video, which shows how to analyze and improve voice agent interactions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/video_thumbnail_optimize_voice_agents.png)](https://salesforce.vidyard.com/watch/gHP6eTSAmRWEgWn6rnJiD6)

[](https://salesforce.vidyard.com/watch/gHP6eTSAmRWEgWn6rnJiD6)

**Voice Session Trace**

![Voice session page showing the session log with audio playback, session flow, call metrics, and evaluations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_voice.png)

Open a session to view its data and play back audio for voice-based interactions. The voice session shows the conversation transcript alongside the audio playback controls.

Voice uses automatic speech recognition (ASR) to convert speech to text as input to the voice agent. Each word receives a confidence score that indicates how certain the transcription engine was of that word. In the session transcript, words below the confidence threshold appear with a dotted underline. Background noise, poor call or audio quality, fast speech or varied accents, and specialized domain vocabulary affect speech recognition.

Word-level confidence scores are captured on the ASR step of the `AiAgentInteractionStep` object in the session tracing data model. Confidence isn't the same as transcription accuracy: a high-confidence word can still be transcribed incorrectly, and a low-confidence word can still be correct. The agent can also recover the intended meaning from context.

**Low-Confidence Words in a Voice Transcript**

![Voice session transcript with a dotted underline on a low-confidence word and a tooltip that the transcription of highlighted words is sometimes inaccurate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_voice_asr_transcript.png)

The transcript viewer highlights words that are sometimes inaccurate. Inspect the session in context.

Each session also receives an **Audio Quality Score** from 0 through 5 that reflects whether an audio or recognition issue likely affected an important response or outcome.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note **Audio Quality Score** is available only for Agentforce Voice customers who use Agentforce Contact Center. For more information about related call-quality scoring, see [Monitor Call Quality with Mean Opinion Scores](https://help.salesforce.com/s/articleView?id=service.voice_setup_mos.htm&type=5&language=en_US).

Use ASR confidence and audio quality score to investigate whether uncertain recognition, degraded audio, or another voice condition contributed to an abandoned session.

To apply the same assessment across multiple sessions, create a conversation-level evaluation in Tests. For instructions, see [Create Custom Evaluations](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_custom_evaluations.htm&release=264.0.0&type=5 "Custom scorers evaluate AI agent sessions against specific criteria that you define, like tone, brand voice, or business outcomes. Use them alongside default scorers to get a complete picture of agent performance."). For a ready-to-use prompt template that classifies voice ASR and audio quality, see [Custom Scorer Prompt Examples](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorer_examples.htm&release=264.0.0&type=5 "Use basic and advanced prompt examples to create custom scorers for common evaluation patterns.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note When you write a scorer prompt template, insert `{!$Input:Session}`. This merge field supplies the evaluator with the full transcript and turn-level ASR metadata from the captured session payload.