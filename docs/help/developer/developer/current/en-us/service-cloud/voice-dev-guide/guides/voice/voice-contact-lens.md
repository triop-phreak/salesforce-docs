---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42bacf548406f727edc57ffb9b65db4d692305cf5a55e4fa124c0966bcb428e7
title: Transcribe Longer Calls with Contact Lens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-contact-lens.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03d53d9346ec19e2be9de8b5dc908a154a3b25dec14f9761bed6a87841075a29
products:
  - Service Cloud Voice
---

# Transcribe Longer Calls with Contact Lens

Use Contact Lens to transcribe calls that are longer than 15 minutes. If you use Amazon Transcribe, only the first 15 minutes of a call are transcribed due to a Lambda function limitation. To trigger real-time transcription of a call with Contact Lens, enable Contact Lens and real-time transcription for Amazon Connect in your contact flow.

| Required Editions                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                  |
| Available in: **Enterprise** and **Unlimited** Editions                                                                                                                                             |
| Available in: Sales Cloud, Service Cloud, and Government Cloud as an add-on license. Government Cloud is supported only on Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect. |

For a list of supported transcription languages with Contact Lens, see the [Amazon documentation](https://docs.aws.amazon.com/connect/latest/adminguide/supported-languages.html#supported-languages-contact-lens).

- **[Verify that Contact Lens in Amazon Connect is Enabled](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens-enable.md)**


    Contact Lens must be enabled to transcribe calls. To verify that Contact Lens is enabled, you must have AWS IAM permissions with the ability to view Contact Lens details in Amazon Connect.

- **[Create a Contact Flow with Contact Lens](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens-in-new-flow.md)**


    To help you get started, use the packaged sample contact flows already set up with Contact Lens.

- **[Enable Contact Lens and Transcription in an Existing Contact Flow](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens-in-existing-flow.md)**


    You can enable Contact Lens and real-time transcription in contact flows that you already created. To enable Contact Lens and transcription in an existing contact flow, add the recording block to the flow and enable real-time and post-call analytics.

- **[Improve Contact Lens Transcription Accuracy with a Custom Vocabulary](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens-custom-vocabulary.md)**


    Add one or more custom vocabularies to transcribe domain specific terminology correctly. Use it to fix the capitalization and spelling of domain-specific lingo and to mask text. To mask text, enter the term in the custom vocabulary file and display the term as \*\*\*.
