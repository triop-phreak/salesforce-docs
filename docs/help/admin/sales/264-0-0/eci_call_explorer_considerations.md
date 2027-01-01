---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cedfd4e10463198f14622b4f3c83a0a3e1c038898f2bb8b21b60ca14ff4bca59
title: Considerations for Call Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_call_explorer_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_call_explorer_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7db9bd97d1fd5b094eb266432816f09858fd4ffd4b68944cc771479c3e3354d1
description: To use Call Explorer, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Call Explorer

To use Call Explorer, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

| Available in: Lightning Experience |
| --- |
| Available in **Starter**, **Pro**, **Enterprise**, **Performance**, **Unlimited**, and **Agentforce 1 Sales** Editions with the Einstein for Sales add-on and Einstein Conversation Insights. |

## Call Explorer Feature Language and Locale Support

Call Explorer supports these languages and locales.

- Arabic
- Bulgarian
- Catalan
- Chinese (Simplified and Traditional)
- Croatian
- Czech
- Danish
- Dutch
- English (Australia), English (England), English (India), English (Ireland), English (New Zealand), English (Scotland), English (US)
- Finnish
- French (Canada), French (France)
- German
- Greek
- Hebrew
- Hindi
- Hungarian
- Icelandic
- Indonesian
- Italian
- Japanese
- Korean
- Latvian
- Lithuanian
- Norwegian
- Polish
- Portuguese (Brazil), Portuguese (Portugal)
- Punjabi
- Romanian
- Russian
- Serbian
- Slovak
- Spanish (Spain), Spanish (US)
- Swedish
- Thai
- Turkish
- Ukrainian
- Vietnamese

For orgs using Vendor Transcript Processing, the languages available for transcription are limited to those supported by each vendor. Check the help resources for each vendor to see the complete list of languages available:

- [Google Meet](https://support.google.com/meet/answer/12849897)
- [Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/meeting-transcription-captions)
- [Zoom Meetings for Video](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064927#h_47258300231281709697709599)

## Call Explorer Large Language Model Support

Call Explorer supports these models.

GPT 4 Omni (GPT-4o)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note To use this model, make sure access to OpenAI models is turned on. For more information about configuring model providers, see [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&language=en_US).

## Call Explorer and Einstein Requests Usage

Usage Types Billed by Feature    
| Card | type | description | notes |
| --- | --- | --- | --- |
| Einstein Requests | Einstein Requests | Usage is calculated based on questions asked. | See Einstein Usage. |

## Call Explorer Limitations and Allowances

- Einstein Conversation Insights is not supported in Experience Cloud or Government Cloud.
- Call Explorer does not support prompt configuration with prompt templates.
- The Einstein Trust Layer detects and masks certain types of sensitive data. Some data types detected by the Einstein Trust Layer are not supported in all the languages that Call Explorer supports. For example, company name and credit card detection are supported in English, French, German, Italian, Japanese, and Spanish only. For more information see [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&language=en_US).

## Other Considerations

- Call Explorer is also supported as an invocable action.
- Call Explorer is also available with Agentforce (Default) and flows as a standard action.