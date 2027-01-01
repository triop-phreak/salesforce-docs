---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aea3652dc0d9484967b33a28e8f9921fb5cb9aa17f9cb0a785c1825d9f76304
title: Considerations for Call Summaries and Generative Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_call_summary_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_call_summary_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c7863142e036adc57ec55f513ce2ec2fe02ab626f66add4f6691c1c53727181
description: To use call summaries and generative conversation insights, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Call Summaries and Generative Conversation Insights

To use call summaries and generative conversation insights, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

| Available in: Lightning Experience |
| --- |
| Available in **Enterprise**, **Performance**, **Unlimited**, and **Agentforce 1 Sales** Editions with Einstein Conversation Insights. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note This feature does not draw down credits for AI usage if your org has Agentforce for Sales, Service, or Industry add-on license, or if your org has Agentforce 1 Edition for Sales, Service, or Industry. For more information on generative AI credit consumption, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&type=5&language=en_US). Credits can still be consumed by data services in Data 360 and other related usage.

## Language and Locale Support

Call Summary uses the transcript language from the video call record to guide the large language model to generate output in the specified language. For Generative Conversation Insights, the insight must be configured with the same language as the transcribed language in order to process generative insights.

The following languages and locales are supported.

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

## Large Language Model Support

Call Summary and Generative Conversation Insights support these models.

GPT 4 Omni (GPT-4o)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note To use this model, make sure access to OpenAI models is turned on. For more information about configuring model providers, see [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&language=en_US).

## Limitations and Allowances

- Call summaries are not currently exposed in Prompt Builder.
- Einstein Conversation Insights is not supported in Experience Cloud or Government Cloud.
- Orgs are limited to 8 active generative conversation insights.
- Call Explorer does not support prompt configuration with prompt templates.
- For Generative Conversation Insights, the insight must be configured with the same language as the transcribed language in order to process generative insights.
- The Einstein Trust Layer detects and masks certain types of sensitive data. Some data types detected by the Einstein Trust Layer are not supported in all the languages that Call Summary supports. For example, company name and credit card detection are supported in English, French, German, Italian, Japanese, and Spanish only. For more information see [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&language=en_US).

## Other Considerations

Call summaries are available for standard reporting and other API features through the [GenAIConversationSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genaiconversationsummary.htm) standard object.