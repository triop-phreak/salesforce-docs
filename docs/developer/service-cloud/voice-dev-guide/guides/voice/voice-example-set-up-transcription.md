---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5268ea55e05f6b9365ffd2a42e3b098810af7aba1d874581bd7d6e0ceb626012
title: Set Up Call Transcription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-set-up-transcription.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-set-up-transcription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c85c87862e1818ba2d4636ec14cd2c9069cca28776c470acf471c5789f5a39ad
products:
  - Service Cloud Voice
---

# Set Up Call Transcription

To convert call conversations to text, set up real-time call transcription. The transcripts appear in the voice call record in real time and after the call. Salesforce Voice supports transcription from Amazon Transcribe and Contact Lens, and both services are available with Amazon Connect.

| Required Editions                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                  |
| Available in: **Enterprise** and **Unlimited** Editions                                                                                                                                             |
| Available in: Sales Cloud, Service Cloud, and Government Cloud as an add-on license. Government Cloud is supported only on Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect. |

This configuration applies to these telephony models:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

**note:** When an additional rep joins a call between a rep and a customer, Amazon Connect stores the audio streams from each rep in a separate channel. As a result, you might see duplicate call transcripts, and the initial reps words might be attributed to the customer. This issue applies to transcription from both Amazon Transcribe and Contact Lens.

- **[Transcribe Calls with Amazon Transcribe](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-transcribe-with-amazon-transcribe.md)**


    Use Amazon Transcribe to transcribe calls in real time. With Amazon Transcribe, transcriptions are capped at 15 minutes because of a Lambda function limitation.

- **[Transcribe Longer Calls with Contact Lens](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-lens.md)**


    Use Contact Lens to transcribe calls that are longer than 15 minutes. If you use Amazon Transcribe, only the first 15 minutes of a call are transcribed due to a Lambda function limitation. To trigger real-time transcription of a call with Contact Lens, enable Contact Lens and real-time transcription for Amazon Connect in your contact flow.
