---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfd8bf19adb45a78f717198e66cb52908b026e5f71b2224335f0390879444c28
title: Select the Right Persona for Your Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_select_voice_persona.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_select_voice_persona.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fdc12ebb7b3a8de3159a0ba2ed87486f9184dcef3f1e2c5f5f10969498af70c
description: Selecting the right persona for your agent shapes how every call with your customers goes, so it's worth selecting deliberately rather than by first impression.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Select the Right Persona for Your Agent

Selecting the right persona for your agent shapes how every call with your customers goes, so it's worth selecting deliberately rather than by first impression.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

A persona is the voice that your agent speaks with. It covers everything that goes into how your agent _sounds_, including its tone, style, age, gender, and accent.

You select a persona in the Voice Settings page of the Agentforce Builder. Set your agent's default language first, though: each voice agent is monolingual, and its default language filters the personas available to you. For the full configuration steps, see [Customize the Persona of Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&release=264.0.0&type=5 "Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.").

Getting the persona right comes down to three things:

- Know your context. Your use case and audience drive concrete choices, like speech rate, accent, and how much a persona elaborates. There's no single best persona, only the one that fits your customers' situations.
- Screen for quality. Select a voice that represents your brand and feels like a natural partner to your customers. Keep the voice separate from the agent's instructions: fix issues like long intros or repetitive apologies by refining your instructions, not by changing the persona.
- Test and fine-tune. Test a persona against your real use case, not just one sample line. If the default doesn't fit, fine-tune one setting at a time and re-test after each change.

However you select, test the persona before you rely on it. A voice can sound right on a single sample line and still change in a real, multi-turn conversation, with pauses, interruptions, and corrections. Always audition your choice in a full interaction, not just a quick sample, before you commit to it.

## Know Your Context

Your use case and audience drive these choices. There's no universally best persona, only the one that best fits the situations, your use case, and audience.

 
| Consider... | Select a persona that... |
| --- | --- |
| Your use case is complex, or your audience is unfamiliar with your product | Defaults to a moderate, unhurried pace |
| Your use case is simple or transactional and your audience is experienced | Defaults to a brisker pace |
| Most of your callers are in one region | Matches that region's accent and pronunciation |
| Your audience spans many regions | Uses neutral, widely understood pronunciation, and avoids regional idioms |
| Your use case is quick and transactional | Tends towards concise responses |
| Your use case is complex or high-touch | Elaborates on answers when a customer needs more detail |

This table covers the choices that your use case drives directly. You judge a persona's other qualities, like its overall character and how well its tone fits your brand, by ear rather than by rule.

A persona's default pace and expressiveness are a starting point, not fixed. Select a persona mainly for the qualities you can't change later, like its accent and character. You can fine-tune pace and expressiveness afterward.

Your language choice also affects which voice settings are available. English supports all voice settings. Support for other languages varies, and some are still in beta with limited support for advanced settings like the Pronunciation Dictionary. If you're using a Beta language, test carefully before deploying to production. Keep in mind that each language also has its own default characteristics, such as pace and delivery, so factor your language into your persona choice. For the current list of supported languages, see [Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&release=264.0.0&type=5 "When creating, testing, and managing voice-enabled agents consider the supported languages, usage and other limits.").

## Screen for Quality

When you audition a persona, listen for how it sounds, regardless of your use case. Two qualities are worth paying attention to:

- **Articulation** — the voice is clear and easy to follow, with emphasis that feels appropriate, not over-emotive, or flat and unvarying.
- **Brand alignment** — the tone is inviting and professional and fits your brand, neither overly familiar nor robotic.

Both are qualities of the voice itself, so if one feels off, screening a different persona is usually the fix. Some qualities also come from your agent's instructions rather than the voice. If specific words, such as brand or product names, are mispronounced, add them to the Pronunciation Dictionary when you fine-tune.

## Test and Fine-Tune

Start by testing a persona's default settings. In Voice Settings, enter a sample message and use **Play** to hear how the persona says it. Use a message that your agent would say, including the words, product names, and phrases common in your business. Try a few different phrases rather than just one. The more realistic the sample, the more you learn. A persona can sound polished on one demo question and still turn robotic after it's handling a real, multi-turn conversation with pauses, corrections, and interruptions. Test it through a full, realistic interaction before deciding.

Play vs. Preview: The **Play** control in Voice Settings speaks whatever text that you enter in the message box, so you can hear the persona's voice on your own sample lines. It plays only that text. It doesn't run your agent. To hear the persona inside a real, simulated conversation, with your agent's instructions and subagents in play, use **Preview** at the agent level to run a full interaction. Because a persona can hold up on a single-line but change under real conversational load, check it both ways: use Play for quick voice comparisons, and Preview to test it through a full interaction.

![Side-by-side comparison of Play and Preview. On the left, the Voice Settings page shows a selected persona with a Preview Message field and the Play button that speaks the entered text. On the right, the agent-level Preview panel runs a full Live Test conversation over the Enhanced Chat v2 connection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_voice_play-preview.png)

If the default doesn't completely fit, fine-tune it with these settings.

- Similarity — controls how closely the generated speech matches the original persona.

Two additional tools help with specific pronunciation and recognition issues. Use them only after testing surfaces a real problem:

- Pronunciation Dictionary — add words or phrases unique to your org that are likely to be mispronounced, with a specified pronunciation (CMU for English, IPA for non-English speech).
- Keyword Boosting — add up to 100 single terms or phrases (uncommon words, proper nouns, product names, industry-specific terms) to improve the model's recognition and transcription accuracy.

For the steps to set up these tools to handle specific recognition challenges, such as regional pronunciations and place names, see [Customize the Persona of Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&release=264.0.0&type=5 "Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.").

Change one setting at a time and re-test after each change. This approach makes sure that you identify what truly made a difference, instead of layering multiple adjustments and losing track of what is effective.

**Switching to a different persona**

If testing leads you to switch personas, treat the new persona as a fresh selection rather than a small adjustment. When you switch, the voice tuning settings automatically reset to the new persona's defaults, so any tuning you did for the previous voice doesn't carry over. That's by design: a different voice has its own default pace, delivery, and articulation. Start over with the same process: listen to the new persona's defaults, screen it for quality, test it against a full, realistic conversation, and only then fine-tune.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Some qualities come from your agent's instructions, not the voice you pick, such as how it opens a call, how it phrases next steps, and how it conveys empathy. If a behavior seems off in testing, note it, but address it in your agent's and subagents' instructions rather than switching personas to fix it. For guidance on writing those instructions, see [Instructions That Shape How Your Voice Agent Sounds and Acts](https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5 "A persona sets how your agent sounds. Its instructions set what it says and how it says it. Use these patterns in your agent and subagent instructions so spoken responses feel natural rather than scripted.").

#### See Also

- [Customize the Persona of Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&release=264.0.0&type=5 "Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.")
- [Agentforce Voice Best Practices](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_best_practices.htm&release=264.0.0&type=5 "Voice-enabled agents need distinct design patterns from text-based agents to handle spoken interaction well. Start with the topic that matches what you're doing right now.")
- [Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&release=264.0.0&type=5 "When creating, testing, and managing voice-enabled agents consider the supported languages, usage and other limits.")