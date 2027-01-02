---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de5d7496dcc6e07dbf1961c65ca153ca618efbe7850b41dd46b86d7f3763b5fa
title: Examples from Amazon Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-connect-examples.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb7a28dcf921d9c20aae469299e1a96e488a827f8a49cec9efc546f27f8ad37
products:
  - Service Cloud Voice
---

# Examples from Amazon Connect

Review Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect implementation examples created by Amazon Connect’s solutions team. The examples cover scenarios such as voicemail setup and external line routing for reps.

For more examples, see the [Amazon Connect Campground in GitHub](https://github.com/amazon-connect/amazon-connect-salesforce-scv).

**note:** Salesforce does not maintain the examples provided by Amazon Connect.

- **[Voicemail Express V2](https://github.com/amazon-connect/amazon-connect-salesforce-scv/tree/master/Solutions/VMX2-VoicemailExpress)**: Provides a basic voicemail capability for Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect. With Voicemail Express, customers can leave a voicemail for a rep or queue. The voicemail is stored in an S3 bucket as a .wav file, a transcription of the voicemail is created, and a new case is created in Salesforce that contains the transcription, a link to the recording, and a clickable callback number.
- **[Follow Me Routing](https://github.com/amazon-connect/amazon-connect-salesforce-scv/tree/master/Examples/AWSSCV-FollowMeRouting)**: Provides an option that allows reps to flag themselves as available using an external phone number. When customers call specifically for that rep, the call is redirected to their external line.
