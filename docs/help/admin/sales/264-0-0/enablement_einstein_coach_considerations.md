---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e76b1affe7b386d6b07cf85c5200e918a4ab182abccc83405c1ec4c69c892fa
title: Considerations for Einstein Coach in Feedback Request Exercises
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_einstein_coach_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_einstein_coach_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91dcb96704e0860588454783ca98ad929ebf0fc7e5ee4ec7a04830fccdde3d46
description: When you use Einstein Coach as the feedback method for a Feedback Request exercise in an Enablement program, certain factors can affect the admin and user experience.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Einstein Coach in Feedback Request Exercises

When you use Einstein Coach as the feedback method for a Feedback Request exercise in an Enablement program, certain factors can affect the admin and user experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales with an Enablement add-on in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

## Understand the Use of Einstein Coach in Feedback Request Exercises

- When creating a Feedback Request exercise with Einstein Coach as the feedback method, admins select a scenario for users to receive feedback on. The scenario selected by default, Receive Feedback on a Sales Pitch, is the only supported scenario and can't be changed.
- Einstein analyzes the pitch for specific criteria. Therefore, submitted recordings that aren’t a product pitch don’t receive relevant feedback.

## Recording and Submitting a Call for Feedback

- Only video calls are submitted. Voice calls aren’t supported.
- Einstein Coach doesn’t support recordings with multiple speakers. The user delivering the pitch must be the only voice detected in the recording.
- The maximum call length supported is 30 minutes.
- Einstein can only evaluate recordings with English transcriptions, but can generate and translate feedback in other supported languages. See the Transcription and Feedback Generation section.
- Record video calls for this exercise using Zoom Meetings, Google Meet, or Microsoft Teams.
- The transcription can take some time to complete and isn’t available right away.
- Only transcribed video calls appear in the dropdown menu when a user is selecting a call to submit for feedback. If the desired call doesn’t appear there, verify that it has a transcription available.

## Transcription and Feedback Generation

- Einstein analyzes and generates feedback based on how a user:
    - Introduces themselves and sets context for the meeting
    - Articulates the value and benefit of a product or solution
    - Defines the business problem and offers a solution
    - Makes compelling points
    - Uses storytelling to connect with the audience
    - Delivers complex information in a short and clear manner
- Artificial hallucinations: AI can mistakenly fill in gaps or make assumptions based on patterns it has learned during training. For Einstein Coach, AI can “invent” details to fill in gaps or to make information seem complete.
- Misinterpretation of words: Different speech variations and pronunciations can lead AI transcribers to misinterpret words, leading to incorrect transcriptions. The misinterpretation of words can lead to sentences that don’t make grammatical sense, which can affect the interpretation of the transcript and misunderstanding the speaker’s intent.
- Errors: When a language model, like the model that powers Einstein, uses flawed transcripts (such as from hallucinations or misinterpretation) to assess a transcript, it can lead to incorrect evaluations because the analysis is based on inaccurate or incomplete data.
- Language: Einstein Coach analyzes English-only transcriptions and generates feedback in English. For users with non-English locales in their settings, the feedback Einstein generates is automatically translated to the user’s locale. Einstein for Sales currently translates to: French, German, Italian, Japanese, and Italian. Translation of English feedback to these supported languages can lead to incorrect evaluations.

#### See Also

- [Connect Video Recording Providers](https://help.salesforce.com/s/articleView?id=sales.ci_setup_recording_providers_video.htm&type=5&language=en_US)