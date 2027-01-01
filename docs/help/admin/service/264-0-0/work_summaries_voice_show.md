---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e6a2ecd9b4493bb1a36e4a817eb547045ef158adfddbc3e37653bf282073ccf
title: Show Work Summaries for Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/work_summaries_voice_show.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_show.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35648b051ebdb734de8cfa42b05bc4abffd29e49187d8da1c951d8232ed93d71
description: To have Einstein predict and fill the conversation summary, issue, and resolution at the end of a call, add the Wrap Up component where the service reps work, map the generated outputs to Salesforce object fields, and activate work summaries for calls. By default, summaries are generated automatically when a call ends, and service reps review and save the summary. You can turn it off if needed. To save summaries automatically without service rep review, turn on automatic saving.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Show Work Summaries for Voice

To have Einstein predict and fill the conversation summary, issue, and resolution at the end of a call, add the Wrap Up component where the service reps work, map the generated outputs to Salesforce object fields, and activate work summaries for calls. By default, summaries are generated automatically when a call ends, and service reps review and save the summary. You can turn it off if needed. To save summaries automatically without service rep review, turn on automatic saving.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Work Summaries for Voice is available in Arabic, Amharic, Chinese (Simplified), Chinese (Traditional), Czech, Danish, Dutch, English, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese (Brazilian), Portuguese (European), Romanian, Russian, Spanish (Mexico), Spanish (Spain), Swedish, Thai, and Turkish.

To get the conversation transcripts for voice call records, you can use the [Get Conversation Transcript Flow action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_get_conversation_transcript.htm&type=5&language=en_US). This action has a character limit of 56,000 characters to prevent system timeouts and memory issues when processing large transcripts in Flow automation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Voice Call Summaries are generated from call transcripts. If a transcript is unavailable, such as with unanswered outbound calls or when a transcript can't be accessed, the summary may be empty or inaccurate.

1. **[Create a Quick Action to Store the Generated Voice Call Summaries](https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_quick_action.htm&release=264.0.0&type=5)**  
    Create a quick action that stores the generated voice call summaries in fields of a Salesforce object. For example, the action stores voice call summaries in VoiceCall object fields.
2. **[Add the Wrap Up Component to the Voice Call Record Page](https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_wrapup_add.htm&release=264.0.0&type=5)**  
    To let service reps generate and view the call summaries, add the Wrap-Up component to the VoiceCall record page in the console.
3. **[Map Outputs to Voice Call Summary Fields](https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_map_output.htm&release=264.0.0&type=5)**  
    To store the generated Summary, Issue, and Resolution outputs, map these outputs to fields of the VoiceCall object or one of its related objects. You must map these fields before you can activate work summaries for the service channel.
4. **[Activate Work Summaries for Voice Calls](https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_activate.htm&release=264.0.0&type=5)**  
    To enable service reps to generate and store voice call summaries, activate work summaries for voice calls.
5. **[Manage Automatic Generation and Saving of Voice Call Summaries](https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_auto_generate.htm&release=264.0.0&type=5)**  
    Work Summaries for Voice Calls generates summaries automatically as soon as the call ends. By default, the summary appears on the console for service reps to review and save. To save summaries automatically without service rep review, turn on Automatically Save Summaries.
6. **[Customize the Work Summaries for Voice Prompt Template](https://help.salesforce.com/s/articleView?id=service.work_summaries_voice_prompt_template.htm&release=264.0.0&type=5)**  
    Add custom instructions to the prompt without building a template from scratch by creating a version of the standard Work Summaries prompt templates. Customize the Summarize Voice Call prompt template in Prompt Builder to specify what information Einstein includes and how to format that information or adjust the voice and tone so that responses fit your business needs.