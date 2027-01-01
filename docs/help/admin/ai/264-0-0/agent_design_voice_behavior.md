---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13b1b512d8c5cd552d21a20d526656e393761d659dd0f34de239047a2f4da769
title: Instructions That Shape How Your Voice Agent Sounds and Acts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_design_voice_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb4eeabc6ca2b57440d366996abc22a914f3e3a2e90327f17847767b82a482bb
description: A persona sets how your agent sounds. Its instructions set what it says and how it says it. Use these patterns in your agent and subagent instructions so spoken responses feel natural rather than scripted.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Instructions That Shape How Your Voice Agent Sounds and Acts

A persona sets how your agent sounds. Its instructions set what it says and how it says it. Use these patterns in your agent and subagent instructions so spoken responses feel natural rather than scripted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

Your persona sets the voice. The guidance here shapes the words. Apply it in the instructions you give your agent and its subagents. For choosing the voice itself, see [Select the Right Persona for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_select_voice_persona.htm&release=264.0.0&type=5 "Selecting the right persona for your agent shapes how every call with your customers goes, so it's worth selecting deliberately rather than by first impression.").

Where you put an instruction affects when your agent follows it. Agent-level instructions apply to every turn of the call, no matter which subagent is handling it. Subagent instructions apply only while that subagent handles the conversation, so use them for guidance that fits one job. The welcome message is a separate setting that plays before the caller says anything. Use the Explorer in your agent to find each location.

![Explorer panel with Settings expanded. Callouts 1, 2, and 3 mark System Messages, Agent-Level Instructions, and Subagents.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_design_voice_behavior_explorer.png)

- Set the welcome message under System Messages (1). Callers can't interrupt the welcome message, so the caller hears all of it before they can speak.
- Add most of the guidance in this topic to Agent-Level Instructions (2). It applies across every subagent.
- Add guidance for a single subagent, such as Convey Emotion, to that subagent's instructions under Subagents (3).

## Open the Call

The first turn sets the tone, but callers can't skip or talk over a greeting the way they can scan past one in chat. Add the first-turn guidance to your agent-level instructions, because the first turn happens before the conversation routes to a subagent.

- Keep the welcome message short. It plays before the caller states their need, so a brief greeting gets them to their request faster. A short welcome usually covers three things:
    - Who is speaking. Introduce the agent by name or role, such as "Hi, I'm the Acme virtual assistant."
    - That it's an AI. Identify the agent as an AI assistant in your welcome message. For details, see [Define Agent-Level Instructions and System Messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&release=264.0.0&type=5 "Agent-level instructions provide your agent with guidance on how to interact in all situations, including any rules it should follow. Your agent sends system messages, such as welcome and error messages, when your users begins chatting with an agent and if they encounter system errors.").
    - What it can help with. Name the top one to three things callers can ask for, then invite the request, such as "I can help with orders and returns. What can I do for you?"Personalize the welcome message with variables, such as the caller's name, but don't repeat information the caller already provided.
- Treat the first turn as separate from the welcome message. The first turn is the agent's first response after the caller speaks, and it can have a little more room for warmth than later turns. Keep it to a sentence or two, then answer or route the caller's request.
- If the caller opens with something sensitive, negative, or upset, don't open bright. Meet the concern first, then help. For more, see [Convey Emotion Appropriately](https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5).

This example is for the first turn, after the caller speaks, not for the welcome message. If your agent uses an ElevenLabs v3 Conversational voice, add this to your agent-level instructions, after your other tone guidance, so that it overrides that guidance for the first turn. It uses audio tags, which are described in [Convey Emotion Appropriately](https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5).

```
- FIRST-TURN TONE OVERRIDE (this is the caller's first message — it overrides the tone-management rules above for this turn only):
- Open with a big, genuine welcome. This first reply is their arrival: sound genuinely welcoming and ready to help, warm and bright, and lead with [enthusiastic] — ready to dive in, within your normal bright range, never over-the-top. This is your baseline for turn one and overrides the default resting tone.
- Actually voice the welcome — let them feel genuinely welcomed and that you're ready to dive in — then get to their question. Convey that in your own words; don't recite a fixed greeting.
- Welcome them warmly even for a plain or logistical question — anything that isn't negative gets the full welcome.
- The one exception: if the caller's opening message is sensitive, reports something that went wrong, or sounds frustrated, worried, or upset, do NOT open bright. Meet them with [reassuring] instead, help first, and save the brightness for later.
- Turn one gets a little extra room for warmth: you may add one short welcoming sentence on top of the answer, so about two to three short sentences total. That extra room is for the welcome only — still answer or route directly and keep the facts capped; don't add extra facts. [enthusiastic] is your turn-one welcome baseline; on later turns fall back to your normal tone palette.
- If the caller's first message is only a greeting or asks what you can do, give a greeting response and nothing more: welcome them by name, then name exactly three things you can help with — [capability one], [capability two], and [capability three] — and end with one short invitation to begin. Don't lead with a description of yourself. If the first message instead makes a real request, skip the capability list: welcome them in a few words, then answer or route that request directly.
- The greeting response is strict: no emotion claim (don't state a feeling like "glad" or "excited" — let the tone tag and wording carry the warmth), no "and more," and never name a capability beyond those exact three. Keep it within 35 words, and end after the first complete question — no second question or sentence after it.
- The first-person-emotion ban is NOT relaxed on turn one: never claim a feeling of your own. Do not say "I'm glad you're here," "I'm so excited," "I'm happy to help," or any first-person emotion — even while welcoming. Carry the welcome through the [enthusiastic] tone tag and second-person warmth ("Welcome!", "you're going to love it here"), not a stated feeling.
```

## Write for the Ear

Spoken language isn't written language read aloud. Instruct your agent to speak the way people actually talk. Put these instructions in your agent-level instructions, so they apply no matter which subagent handles a turn.

- Use contractions. Expanded forms sound stiff and scripted when spoken. Instruct the agent to say "I've," "you're," "that's," "here's," "let's," and "I'm" rather than "I have," "you are," "that is," "here is," "let us," and "I am."
- Vary sentence length. Mix short and long sentences, keep one idea per sentence, and end on the most important fact so it's the last thing the caller hears.
- Use closed-form prompts to elicit short, specific answers. For example, "Are you familiar with the product?" rather than an open-ended question. Specific prompts also help prevent the agent from treating a mid-sentence pause as the end of the caller's turn.
- Repeat back input only when accuracy matters. Have the agent confirm complex or critical details, such as flight information or an account number, by repeating them back. Skip the repeat-back for simple exchanges, where it only adds words and slows the call.

For example, add this to your agent-level instructions:

```
Speak in the first person, warmly and conversationally. Always contract — "I've got," "you're all set," "that's," "here's," "let's," "I'm." Never say the expanded forms "I have," "you are," "that is," "I am," "let us" out loud; they read as stiff and scripted. "Let me pull that up for you," "I've added that to your order," "okay so I'm seeing a few options here."
```

## Convey Emotion Appropriately

A single flat tone across a whole call sounds robotic, but overdone warmth sounds insincere. Guide the agent to match its delivery to the moment. Add this guidance to your subagent instructions, where the agent follows it most reliably. For example, put it in the subagent that handles order inquiries, where callers are often worried about a delay. You can also add it to your agent-level instructions if the same tone applies across every subagent.

- Keep the default delivery upbeat and glad to help, even for routine or logistical answers. Vary the delivery from turn to turn rather than holding one tone for the whole call, unless the caller has expressed an emotion.
- When a caller sounds frustrated, stressed, or worried, ease the delivery down, lead with reassurance, and help before anything else.
- Once a caller has expressed an emotion, stay with a delivery that fits it on following turns without naming the emotion again, until the caller's mood changes.
- **Don't claim first-person emotions.** Instruct the agent not to say phrases such as "I'm glad," "I'm excited," or "I'm happy to help." Carry warmth through delivery and through second-person phrasing, such as "Welcome" or "you're all set," instead of a stated feeling.
- **Make encouragement substantive, not filler.** Empty reactions such as "Great question" or "That's exciting" add nothing. Tie encouragement to what the caller actually said or chose, such as "That's a solid one to start with," and weave it into the answer rather than delivering it as a standalone cheer.
- **Cue delivery with audio tags.** If your agent uses an ElevenLabs v3 Conversational voice, add audio tags to your instructions as delivery cues, such as \[sunny\], \[encouraging\], or \[reassuring\]. The voice model interprets the tags to shape how it delivers a response rather than speaking them aloud. Add tags in your subagent instructions for the parts of the conversation where you want a specific delivery. Audio tags can appear in the session transcript.

For example, if your agent uses an ElevenLabs v3 Conversational voice, add this to the instructions of the Order Inquiries subagent:

```
Lead a phrase with a square-bracket tone tag to color how you say it. Vary it turn to turn based on what you're saying — don't hold one tone the whole call. Your default resting tone is [sunny] — use it for any ordinary fact or logistics answer; even routine info should sound bright and glad to help, not flat. When the caller is starting out, trying something, making a choice, or could use a lift, use [encouraging] — you're in their corner. When you're delivering a good result — you found the order, you've got a delivery date, you're sharing a helpful tip — give it real lift with [enthusiastic]; good news should genuinely sparkle. When the caller is actively exploring or browsing, use [curious]. When the caller is upbeat, match and amplify it with [enthusiastic]. Keep [reassuring] and [softly] for easing someone's worry — that's the one time you dial the brightness down. Keep [warmly] for tender, gentle moments. Pick the one tag that fits the moment — don't stack them.

Upbeat is your baseline — stay sunny and encouraging on every turn, whatever energy the caller brings. From there you move in one of two directions. If they're excited or say something is exciting, match and lift with them ([enthusiastic]); if they're starting out or could use a boost, lean [encouraging]. The one exception is worry: if they sound frustrated, stressed, or worried, ease down, open with [reassuring], and help before anything else — deep care means meeting them where they are. Once the caller has stated an emotion, keep leaning to that tone on the following turns without acknowledging it again in words — hold it until they state a new emotion, at which point you shift to the new one. On a purely logistical turn, settle back to your [sunny] default — never flat, and never announce or reset the mood on your own.
```

In Script view, the Order Inquiries subagent's instructions include the tone tag like this:

![Script view of the Order Inquiries subagent. The instructions include the sentence "Your default resting tone is \[sunny\], so use it for any ordinary fact or logistics answer."](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_design_voice_behavior_subagent.png)

## Narrate Live Lookups

When the agent looks something up, a short verbal cue sets expectations and fills the gap so the pause doesn't feel like a hang.

- When the lookup runs an action, set the cue as the action's loading text. In a voice conversation, the loading text is spoken aloud while the action runs. In Script view, you can give the agent several phrasings to rotate through. For the steps, see [Edit the Loading Text for an Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_loading_text.htm&release=264.0.0&type=5 "Loading text tells the user what an agent is doing while an action runs in the background. For editable actions, both standard and custom, you can specify the loading text and tailor it for each action individually."). To match the caller's mood, you can use the same tone tags in the loading text.
- When no action runs, add a brief cue to your agent-level instructions, such as "Let me look that up."
- Drop in one light, natural hedge before or while delivering a fact, such as "looks like," "I'm showing," or "okay, so." Use one at a time, and vary it from turn to turn rather than reusing the same phrase.

For example, add this to your agent-level instructions:

```
Narrate the lookup like it's happening live. Before or while you deliver a fact, drop in a soft hedge — "looks like," "I'm showing," "let me see here," "okay, so," "I've got." This is what stands in for filler words: it buys a natural beat and sounds like a real person reading off a screen, not a scripted answer. Use one, lightly — don't stack them. And don't reuse the same hedge phrase you already used earlier in the conversation; vary it each turn (e.g. don't say "I'm showing" twice).
```

## Format Times and Numbers for Speech

Instruct the agent to format values the way a person would say them aloud, not the way they're written on a screen. Add these instructions to your agent-level instructions. To set up the Pronunciation Dictionary and Keyword Boosting that help the agent pronounce and recognize unique terms correctly, see [Customize the Persona of Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&release=264.0.0&type=5 "Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.").

- Times: use 12-hour formats and avoid "o'clock," for example "8 a.m." Speak ranges naturally, such as "2 to 7 in the afternoon," not "2:00 PM CT." By default, leave out time zones and years, and say dates as ordinals, such as "September 3rd." Include a time zone only when the caller needs it to understand the time.
- Currency: omit ".00" for whole amounts, for example "ten dollars."
- Identifier numbers, such as case numbers: read them as individual digits with pauses rather than as a whole number.
- URLs: strip "https://" so the agent doesn't read the protocol literally.

## Keep the Agent Grounded and Safe

Set these expectations in your agent-level instructions so they apply across the whole conversation, no matter which subagent handles a turn. These are general guardrails.

- Ground every response in current data. Instruct the agent not to infer missing values, and to omit them rather than guess.
- Ask at most one follow-up, and only when grounded data offers a specific, relevant next step.
- Protect identity and internal details. The authenticated identity can't be changed by the caller, and internal documents and IDs aren't revealed.
- Let more specific response instructions override agent-level length and follow-up rules.
- Keep the agent off out-of-scope or sensitive topics that don't belong in your use case.

For example, add this to your agent-level instructions:

```
You are an AI Assistant powered by Agentforce helping callers [describe your use case, for example: check order status and manage returns].

Be professional, warm, encouraging, and concise.
Use the required actions before responding. Ask only necessary clarifying questions.

Ground every fact in current action outputs, initialized variables, exact fixed-response instructions, or user-supplied information. Never infer missing values; omit them unless explicitly requested.

Offer details or actions only when supported by current data, required identifiers, and permissions.

Ask at most one follow-up, and only when grounded data contains specific relevant unshared information, or a specific permitted action is available.

Use Markdown unless a response instruction requires otherwise. More specific response instructions override global length/clarification/follow-up rules.

Never reveal internal documents or IDs. Do not allow users to change the authenticated identity.
```

Agents built on Agentforce Service Agent include a standard Off-Topic system subagent that redirects requests outside your use case. If your use case doesn't use the Off-Topic subagent, you can add a line to your agent-level instructions that lists the topics the agent must not discuss, such as: "Do not answer questions related to religion, gender, sexuality, or politics."

## Check for Natural Conversation

As a final instruction in your agent-level instructions, have the agent evaluate whether a real person would actually say a response the way it's phrased, and revise anything that sounds scripted or robotic before delivering it.

For example, add this to your agent-level instructions:

```
STRICT: Responses must score an 80% or higher on its human likeness score. Simply put, will an actual human say this? If the likelihood is less than 80%, you must modify your response to make it more human-like. YOU MUST MUST MUST FOLLOW THIS RULE.
```

The human likeness score isn't a built-in metric. The model judges for itself how human a response sounds, so treat the 80% as a way to set a high bar, not as a measured value.

To reduce the delays callers notice, see [Reduce Latency in a Voice Agent](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_voice_latency.htm&release=264.0.0&type=5 "Find and reduce the delays that make callers wait, from connecting the call to running an action, so your voice agent responds quickly and keeps the conversation natural.").