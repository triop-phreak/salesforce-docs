---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3c89755b3aa2236b8193ec19e6479d8c1f71705bf2e2996bd2847a63813c8c9
title: Set the Voice Call Record Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-voice-call-record-type.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voice-call-record-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05fafb3ebd4be4601139ec6f412f0c63b24a2ed8969fa9afc5425ee008ac1084
products:
  - Service Cloud Voice
---

# Set the Voice Call Record Type

Customize the page layout of a voice call record.

The record type determines the page layout of a voice call record. Configure your system to automatically set the record type when you create the voice call record by passing in `“RecordTypeId”:”RECORD_TYPE”` inside the `callAttributes` parameter, where `RECORD_TYPE` is the unique identifier for the voice call record type. For example, `{"callAttributes": "{\"RecordTypeId\": \"012300000012BYNQAG\"}"}`.

After a voice call record is set, reps can manually change its record type through the Salesforce Lightning Experience UI.

**See Also**

- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm)
- [_Salesforce Object Reference for the Salesforce Platform:_ VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm)
