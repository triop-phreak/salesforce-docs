---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63d7847d72bec57c7804eb895ee57f79e7e42eb0242070cdefe660c643464141
title: Transcribe Calls with Amazon Transcribe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-transcribe-with-amazon-transcribe.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-transcribe-with-amazon-transcribe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c327f7d80098ee8256efaba985ad27cfc4fc1cb6a0b49b004b26b4c5ff9309f
products:
  - Service Cloud Voice
---

# Transcribe Calls with Amazon Transcribe

Use Amazon Transcribe to transcribe calls in real time. With Amazon Transcribe, transcriptions are capped at 15 minutes because of a Lambda function limitation.

| Required Editions                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                  |
| Available in: **Enterprise** and **Unlimited** Editions                                                                                                                                             |
| Available in: Sales Cloud, Service Cloud, and Government Cloud as an add-on license. Government Cloud is supported only on Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect. |

|                                 |            |
| ------------------------------- | ---------- |
| **Ease of Implementation**      | Medium     |
| **Estimated Time to Implement** | 45 minutes |

For a list of supported transcription languages with Amazon Transcribe, see the [Amazon](https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html) documentation.

- **[Set Up Call Transcription with Amazon Transcribe](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-call-transcription-with-amazon-transcribe-setup.md)**


    To set up real-time call transcription with Amazon Transcribe, configure the Amazon Connect contact flow to invoke the kvsConsumerTrigger Lambda function, and verify the Amazon AWS region and service quota settings.

- **[Improve Amazon Transcribe's Transcription Accuracy with Custom Vocabulary and Filters](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-vocabulary.md)**


    Use a custom vocabulary to ensure that your transcript displays terms with the correct spelling and capitalization. Use vocabulary filters to filter or mask unwanted content, like profanity.

- **[Amazon Transcribe's Transcription Languages Supported by Salesforce Voice](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-setup-amazon-connect-transcription-languages.md)**


    Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect support multiple languages.

**See Also**

- [kvsConsumerTrigger Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.md)
- [Amazon Connect Flows](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-flows.md)
- [_Salesforce Help:_ Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5)
