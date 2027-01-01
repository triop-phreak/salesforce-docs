---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f22264ae86192afa3d20210f916d4f27942f4f5523423a570c24ff2959aa6359
title: Customize the Persona of Your Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_configure_voice_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d743575ab873da5359532c60e6c643085affead59cbc651370fa1758d908def
description: Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Customize the Persona of Your Agent

Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d133612e75">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133612e78">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133612e75 ">To build and manage Service Agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d133612e78 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Select the Right Persona for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_select_voice_persona.htm&release=264.0.0&type=5 "Selecting the right persona for your agent shapes how every call with your customers goes, so it's worth selecting deliberately rather than by first impression.")
- [_Video_: Set Up a Voice-Enabled Agent in Agentforce](https://salesforce.vidyard.com/watch/EkkZ97mTJKmfADwGyFsfsX)

## Customize the Persona for Your Agent in Agentforce Builder

Customize your agent’s voice by modifying the voice settings. While the voice settings can be updated at any stage, we recommend adding a voice-enabled connection such as Telephony to your agent first. The voice settings apply to all voice-enabled connections for that agent. To modify the voice settings, first make sure that your agent is deactivated. The voice settings shape how your agent sounds. To shape what it says and how it phrases spoken responses, see [Instructions That Shape How Your Voice Agent Sounds and Acts](https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5 "A persona sets how your agent sounds. Its instructions set what it says and how it says it. Use these patterns in your agent and subagent instructions so spoken responses feel natural rather than scripted.").

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app. On the Agents tab, click the name of your agent.
2. In the Explorer panel, under Agent Definition Settings, select **Voice Settings**. These voice settings apply to all voice-enabled connections that you add to this agent.
    
    ![Explorer panel with voice settings highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_explorer_voice_settings.png)
3. Select a persona from the drop down menu and review its description. To see the voices available for each language, review the [Voice Catalog for Agentforce Voice](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-voice-catalog.html). Enter a message in the Preview Message field and click **Play** to test the audio.
4. Use the Advanced section to further fine-tune the persona. Make sure to test the settings and consider your audience and content and adjust the settings if necessary.
    - Speed: Allows you to either speed up or slow down the pace of the generated speech.
    - Similarity: Controls how closely the generated speech matches the original persona you selected.
    - Stability: Determines how stable the voice is and the randomness between each generation. Lower values allow for more expressiveness and higher values make speech less expressive or more monotone.
5. Under the Pronunciation Dictionary, add any words or phrases that are unique to your organization or use case and are likely to be mispronounced. This is an optional step.
    
    - Word: Add the word or phrase.
    - Pronunciation: Specify the pronunciation for the word or phrase you entered.
    - Type: Select the type of pronunciation dictionary to use: Select CMU for English and IPA for non-english speech. The Carnegie Mellon University (CMU) dictionary is an American English pronunciation dictionary using a simplified ASCII-based phoneme set (ARPA) for speech technology (e.g., "cat" is K AE T). The International Phonetic Alphabet (IPA) is a global system using unique characters, often from Latin and Greek, to represent speech sounds (e.g., "cat" is /kæt/). Tip Listen to the agent pronouncing the word or phrase in the voice preview to determine if the word or phrase required adding it to the pronunciation dictionary.
    
    ![Basic and Advanced settings sections of the voice settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/voice_settings_combined.png)
6. Under the Keyword Boosting, enter single terms or phrases that are unique to your organization or might be difficult to translate to text. Keyword boosting can improve the ability of the model to correctly recognize terms and phrases you specify. While the pronunciation dictionary provides the phonetic spellings or pronunciation guidance, keyword boosting helps the model recognize the terms and phrases and transcribe more accurately.
    
    - Enter single terms or phrases such as uncommon words, proper nouns, product names, and industry-specific terms.
    - Capitalize keywords as you want them to appear in transcripts.
    - Limit to 100 keywords.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note This is an optional step. Use keyword boosting only when necessary and after careful testing, because it can interfere with the recognition of similar-sounding words. Use it only if words or terms are being misinterpreted or transcribed incorrectly.
    
    These examples show how keyword boosting can improve recognition accuracy and confidence scores for industry-specific terminology.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note The confidence scores are illustrative examples showing typical improvement patterns. Actual results can vary based on audio quality, accent, and context.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Source</td><td class="slds-cell-wrap" style="vertical-align:top;">Confidence Score - Before</td><td class="slds-cell-wrap" style="vertical-align:top;">Confidence Score - After</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">account number</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "a count", "confidence": 0.82154321</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "account", "confidence": 0.97891234</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">representative</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "represent a tip", "confidence": 0.79043218</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "representative", "confidence": 0.98654321</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">billing department</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "building", "confidence": 0.81234567</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "billing", "confidence": 0.96789012</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">escalation</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "escalate shin", "confidence": 0.76543210</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "escalation", "confidence": 0.98123456</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">customer service</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "customer", "confidence": 0.84567890</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "customer", "confidence": 0.97234567</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">technical support</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "tech nil call", "confidence": 0.83456789</td><td class="slds-cell-wrap" style="vertical-align:top;">"word": "technical", "confidence": 0.98345678</td></tr></tbody></table>