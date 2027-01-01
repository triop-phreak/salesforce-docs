---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcff26153ed622b4f378977b449ba9dec5331233297bf8d4143cd88416274c3a
title: Speech-to-Text Model for Voice Transcription
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_configure_speech_to_text_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_configure_speech_to_text_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac2dbe9e097d258f130e27405ce1f0e2a9f9ab62d9b85a58dfca70b87174503d
description: Voice transcription converts spoken conversations into text during voice interactions. The speech-to-text model determines both the LLM used to transcribe voice calls and the languages supported for transcription.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Speech-to-Text Model for Voice Transcription

Voice transcription converts spoken conversations into text during voice interactions. The speech-to-text model determines both the LLM used to transcribe voice calls and the languages supported for transcription.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Agentforce Contact Center with Salesforce Voice</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126023e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126023e73 ">To use speech-to-text model:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126023e73 ">Agentforce Contact Center Admin (Salesforce Voice) Permission Set</td>

        </tr>
      </tbody>
    </table>

## Understand Speech-to-Text Models

Speech-to-text models determine how spoken audio is processed and transcribed during voice interactions. The speech-to-text models support:

- Low-latency speech model – optimizes real-time transcription with fast response times during live voice conversations.
- Universal speech model – supports transcription across a broad set of languages and regions.
- Global language speech model - provides high-accuracy speech-to-text across languages

## Low Latency Speech Model

Use the Low-Latency speech model for real-time voice interactions. This model is optimized for conversational speech recognition and supports low-latency streaming transcription for interactive voice experiences.

Key characteristics include:

- Optimized for low latency streaming transcription
- Higher transcription accuracy for conversational audio
- Supports multilingual transcription capabilities
- Delivers the fastest response times among all three models, fine-tuned specifically for low-latency streaming transcription.
- Designed for faster response times in live conversations

## Universal Speech Model (Beta)

Use the Universal Speech model to support transcription across a wide range of languages used in voice interactions. This model supports streaming transcription for multiple languages and regional variants.

Key characteristics include:

- Enterprise-grade infrastructure designed for large-scale deployments.
- Supports multilingual transcription capabilities.
- Suitable for organizations operating across multiple countries and languages.

## Global Language Speech Model

Use the Global Speech model to transcribe voice conversations across a wide set of languages.

Key characteristics include:

- Saves time by automating manual transcription.
- Improves transcription accuracy and reliability.
- Suitable for organizations operating across multiple countries and languages
- Provides broader language coverage beyond the Low Latency and Universal models.

## Supported Languages

  
| Low-Latency Speech Model | Universal Speech Model | Global Language Speech Model |
| --- | --- | --- |
| Afrikaans | Afrikaans | Afrikaans |
| Arabic | Arabic | Arabic |
| Belarusian | Bahasa Indonesia | Armenian |
| Bosnian | Belarusian | Assamese |
| Bulgarian | Bengali | Austrian |
| Catalan | Bosnian | Azerbaijani |
| Chinese (Cantonese, Traditional) | Bulgarian | Belarusian |
| Chinese (Mandarin, Simplified) | Catalan | Bosnian |
| Croatian | Chinese (Cantonese, Traditional) | Bulgarian |
| Czech | Chinese (Mandarin, Simplified) | Burmese |
| Danish | Croatian | Cantonese |
| Dutch | Czech | Catalan |
| English | Danish | Croatian |
| Estonian | Dutch | Czech |
| Finnish | English | Danish |
| Flemish | English (USA, UK, Australia) | Dutch |
| French | Estonian | English |
| Galician | Finnish | Estonian |
| German | Flemish | Filipino |
| Hebrew | French | Finnish |
| Hindi | Galician | French |
| Hungarian | German | Galician |
| Indonesian | Hebrew | Georgian |
| Italian | Hindi | German |
| Japanese | Hungarian | Hausa |
| Korean | Indonesian | Hebrew |
| Latvian | Italian | Hindi |
| Lithuanian | Japanese | Hungarian |
| Macedonian | Korean | Icelandic |
| Malay | Latvian | Indonesian |
| Marathi | Lithuanian | Italian |
| Norwegian | Macedonian | Japanese |
| Persian | Malay | Javanese |
| Polish | Marathi | Kazakh |
| Portuguese | Norwegian | Korean |
| Romanian | Persian | Kyrgyz |
| Russian | Polish | Latvian |
| Serbian | Portuguese | Lithuanian |
| Slovak | Portuguese (Brazil, Portugal) | Luxembourgish |
| Slovenian | Romanian | Macedonian |
| Spanish | Russian | Malay |
| Swedish | Serbian | Malayalam |
| Tagalog | Slovak | Maltese |
| Thai | Slovenian | Mandarin Chinese |
| Turkish | Spanish | Maori |
| Ukrainian | Spanish (Spain, Mexico) | Marathi |
| Vietnamese | Swedish | Nepali |
| Xhosa | Tagalog | Norwegian |
| Zulu | Tamil | Occitan |
|   | Telugu | Odia |
|   | Thai | Persian |
|   | Turkish | Polish |
|   | Ukrainian | Portuguese |
|   | Vietnamese | Punjabi |
|   | Xhosa | Romanian |
|   | Zulu | Russian |
|   |   | Serbian |
|   |   | Slovak |
|   |   | Slovenian |
|   |   | Spanish |
|   |   | Swahili |
|   |   | Swedish |
|   |   | Tajik |
|   |   | Thai |
|   |   | Turkish |
|   |   | Ukrainian |
|   |   | Uzbek |
|   |   | Vietnamese |
|   |   | Welsh |
|   |   | Xhosa |
|   |   | Zulu |