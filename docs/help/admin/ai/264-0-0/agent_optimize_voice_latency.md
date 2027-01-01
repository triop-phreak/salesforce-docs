---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5610823ca4402db3addc6372a29c91f2d00484dbd37c72237dea6ff2342b7334
title: Reduce Latency in a Voice Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_optimize_voice_latency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_optimize_voice_latency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71670a514b2425ea055590cf66c5e3cc8398e488e5805bf027ec9069c845d832
description: Find and reduce the delays that make callers wait, from connecting the call to running an action, so your voice agent responds quickly and keeps the conversation natural.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Reduce Latency in a Voice Agent

Find and reduce the delays that make callers wait, from connecting the call to running an action, so your voice agent responds quickly and keeps the conversation natural.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

Callers notice delay far more in a spoken conversation than in chat. Silence on a call reads as a dropped connection rather than a pause, so latency affects both how responsive your agent feels and whether callers stay on the line. Latency is rarely caused by a single step. It accumulates across the pipeline, so look at the whole path rather than tuning one stage in isolation.

To check your results, preview a call and listen for gaps before and after each change.

The checkpoints in this topic are ordered roughly by where they occur in a call, from the moment a caller connects to the moment your agent runs an action. Two ideas run through all of them. Reduce work that happens before the agent can respond, and, where you can't remove a delay, cover it so the caller still hears activity.

## Reduce Ring and Connect Time

The first delay a caller experiences is the time before your agent picks up. Every routing hop and every piece of context loaded on connect adds to it.

- Treat connect-time context as a budget. Anything loaded before the agent engages delays the first response. Pass only the context the agent actually needs to start the conversation, and defer the rest.
- Cut handoff hops between the telephony entry point and the agent. Fewer transfers before the agent engages means a shorter wait.

## Streamline the Inbound Omni-Channel Flow

The agent's connection stays pending until the inbound Omni-Channel flow finishes running, so a heavy flow directly delays the first response.

- Keep the runtime path lean. Remove unused branches and any steps the call doesn't need.
- Minimize record reads and data manipulation language (DML) operations in the flow, and make sure that any fields you read are indexed. For more, see [Flow Best Practices](https://help.salesforce.com/s/articleView?id=platform.flow_prep_bestpractices.htm&type=5&language=en_US).

## Speed Up Agent Routing

When a turn arrives, the agent classifies it to decide which subagent handles it. The router's only job is to decide where the turn goes. Any work it does adds to the delay on every turn.

- Use a model built for fast classification, such as the HyperClassifier model, so routing decisions return quickly. You can select it from a dropdown menu in the Canvas view of Agentforce Builder or in the Agent Script block. For how to choose a classification model for a subagent, see [Choosing an AI Model for a Subagent](https://help.salesforce.com/s/articleView?id=ai.agent_subagents_model.htm&release=264.0.0&type=5 "Choose the right AI model for each part of your agent to balance response speed, accuracy, and reasoning depth."). For how classification and routing work, see [Subagent Classification and Routing](https://help.salesforce.com/s/articleView?id=ai.agent_topics_routing.htm&release=264.0.0&type=5 "Learn more about the Agent Router and how to customize it to control how your agent selects subagents in a conversation.").
- Don't run agent actions during routing. Defer any action execution to the subagent that the router resolves to.

In Agentforce Builder, the model dropdown menu for the Agent Router subagent shows which model it uses. HyperClassifier is selected here.

![Model dropdown menu open on the Agent Router subagent. A check mark appears next to HyperClassifier in the Models list, above GPT 4.1 and GPT 4.1 Mini.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimize_voice_latency_hyperclassifier.png)

You can also set the model in the router block of your agent script:

```
model_config:
    model: "model://sfdc_ai__DefaultEinsteinHyperClassifier"
```

## Reduce Perceived Latency

Perceived latency is what the caller feels, and you can reduce it even when the underlying processing time doesn't change. The goal is to make sure the caller always hears that something is happening.

- **Talk sooner with streaming.** Streaming lets the agent begin speaking as its response is generated, instead of waiting for the full response before any audio plays. Streaming is on by default. To turn it off for an agent, add `additional_parameter__disable_streaming: True` to the agent's script. The setting applies to every channel the agent is enabled on, so if one agent handles both chat and voice, turning streaming off affects both. To turn streaming off for your whole org, contact Salesforce Customer Support.
- **Cover action waits with loading text.** When an action runs, the agent speaks the action's loading text so the caller hears that work is in progress. To have the agent write a fitting message each time, leave the loading text blank. The agent then generates a message from the caller's request and the action's name and description, so write clear action descriptions. The field shows a required marker, but you can still save it blank. For the steps, and to write your own phrasings instead, see [Edit the Loading Text for an Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_loading_text.htm&release=264.0.0&type=5 "Loading text tells the user what an agent is doing while an action runs in the background. For editable actions, both standard and custom, you can specify the loading text and tailor it for each action individually.").
- **Fill unavoidable gaps with an audio filler.** When action latency can't be reduced further, configure an audio filler so the caller hears a sound rather than silence during the wait. An audio filler is a sound, while loading text is spoken words. For the configuration and a full script example, see the Full Example section of the Modality block in [Agent Script Blocks](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#full-example).

Here is the configuration for an audio filler:

![Agent Script configuration with a beepboop\_config block nested under additional\_configs, alongside speak\_up\_config and endpointing\_config. The beepboop\_config block's max\_wait\_time\_ms is set to 1000 and is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimize_latency_beepboop.png)

This is the Loading Text field for an action in Agentforce Builder. Leave it empty to let the agent write the message.

![Additional Settings for an agent action. Show loading text for this action is checked, and the Loading Text field is empty and marked with a required asterisk.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimize_voice_latency_loading_text.png)

Streaming and loading text work best together. Streaming gets the agent talking sooner, and the loading text covers the longer waits, which together mask most processing latency.

## Reduce Latency During Action Execution

Once an action runs, its own execution time becomes part of the delay the caller hears. Tune the most common sources of action latency. The four sections that follow cover those sources: knowledge content, prompt and model choice, search index setup, and Apex and flow execution.

## Frequently Used Knowledge Content, Such as FAQs

- Avoid re-fetching the same answer live on every request. Cache content that changes rarely and refresh it on a schedule. For example, store your most common questions and answers in the platform cache, fetch them into a variable in Agent Script, and reuse them across the conversation so repeated questions don't each add a round-trip.

## Prompt and Model Selection

- Choose a model that is both fast and accurate for your use case. A model that's fast but unreliable costs you time in retries and corrections. We recommend OpenAI / Azure OpenAI GPT 5.6 Luna. For how to choose a model for each subagent, see [Choosing an AI Model for a Subagent](https://help.salesforce.com/s/articleView?id=ai.agent_subagents_model.htm&release=264.0.0&type=5 "Choose the right AI model for each part of your agent to balance response speed, accuracy, and reasoning depth."). To set the default model option for your org, see [Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&release=264.0.0&type=5 "We recommend using the Salesforce Default model option for Agentforce, which enables Salesforce to select the best model mix for agent accuracy and performance. But you can choose an AWS-Hosted or Google Gemini model option instead.").
- Don't overload the prompt with context. Fewer tokens generally mean a faster response, so include only what the model needs.

## Search Index and Retriever Setup

- Chunk only the fields needed for lookup, which means splitting them into searchable pieces. Chunking unneeded fields produces irrelevant or empty chunks that lower retrieval quality and efficiency. For guidance on choosing fields, see [Optimizing Search Indexes: Field Selection and Chunking](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_optimize.htm&type=5&language=en_US).
- Apply the right filters so the retriever returns only high-quality, relevant data rather than noise. To pass filter values at runtime, use a custom Apex invocable action.

## Apex and Flow Execution

- Keep Apex simple and scoped. Heavy wrappers around Apex increase execution time.
- Trim the payload to what the agent actually processes. Extra data the agent doesn't use still adds weight.
- Move slow, non-blocking DML to asynchronous execution so long-running writes don't hold up the response.
- Avoid running actions one after another in a single turn when you can. Each action adds its own wait.

## Latency Checklist

Use this checklist to review a voice agent for common latency sources.

- Minimize ring and connect time, and reduce handoff hops.
- Pass only essential context on connect.
- Trim the inbound Omni-Channel flow of unnecessary reads and DML, and index read fields.
- Use a fast classification model for routing.
- Avoid agent actions in the router.
- Leave streaming on.
- Leave loading text blank on actions so the agent generates a message, or write your own.
- Configure an audio filler for unavoidable action waits.
- Serve frequently used content from cache rather than re-fetching it live.
- Choose a fast and accurate model for the use case, such as an OpenAI model.
- Don't overload the prompt with unneeded context.
- Chunk only lookup-relevant fields in the search index.
- Keep Apex simple, trim the payload, and move slow DML to asynchronous execution.
- Avoid running actions one after another in a single turn.