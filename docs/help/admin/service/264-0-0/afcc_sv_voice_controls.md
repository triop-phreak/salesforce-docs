---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72677ff45c5e6088c8a42525e46f471291f0002788aab2f9c0163762eb77fdff
title: Voice Control Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_voice_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_voice_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 121aaf2e47a4bbe5d0dca2b0097c95d483bbc3bbf5036cbe13d491f23a87032d
description: Manipulate how text is spoken using Speech Synthesis Markup Language (SSML) tags and text normalization. This helps you configure prompts that align with brand tone and clarity, while accommodating multilingual and regulated enterprise scenarios.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Voice Control Options

Manipulate how text is spoken using Speech Synthesis Markup Language (SSML) tags and text normalization. This helps you configure prompts that align with brand tone and clarity, while accommodating multilingual and regulated enterprise scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

This article applies to:

Salesforce Voice (Native Telephony)

Supported SSML tags are `<break>` and `<phoneme>`. Here is syntax and examples for these tags:

`<break>`

inserts a pause between words or sentences. Specify the length of the pause using the time attribute. For example, `<break time="0.5s"/>`. The time duration is in seconds and you can enter a maximum duration of 3 seconds. For example, Thank you for calling. `<break time="1s"/>` Please stay on the line.

`<phoneme>`

customizes pronunciation using a phonetic alphabet like the Carnegie Mellon University (CMU) Pronouncing Dictionary and the International Phonetic Alphabet (IPA). We recommend using the CMU alphabet for consistent and predictable results with more reliable performance.

   
| Feature / SSML Tag | English | Non-English Language | Notes |
| --- | --- | --- | --- |
| SSML Tag: <break> | Yes | Yes | Accepts fraction. |
| SSML Tag: <phoneme> | Yes | No | Supports CMU/IPA |
| Text Normalization | Yes | Yes | Dates, numbers currency, acronyms |

Phoneme tags only work for individual words. For example, if you have a first and last name that you want to be pronounced a certain way, you must create a phoneme tag for each word. An example in the CMU Alphabet is `<phoneme alphabet="cmu-arpabet" ph="M AE1 D IH0 S AH0 N"> Madison </phoneme>`

The prompt also supports text normalization that converts raw input text into a more natural, spoken form before it's rendered by the TTS engine. Here are some examples of how text to speech is rendered with normalization.

 
| Input | With Text Normalization |
| --- | --- |
| €99 | Ninety nine euros |
| 12/08/2025 | Twelfth of august two thousand and twenty five |
| www.example.com/link/to/resource | Double double double dot example dot com slash link slash to slash resource |
| 3.14 | Three point one four |
| 5 kg | Five Kilo Gram |
| 15th Jan | Fifteenth of January |
| 12:00 PM | Twelve PM |