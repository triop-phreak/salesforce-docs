---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 781c9ebf69463a695e8a92d1cc61a8c7bf85c92681cee4137c248f5969fc3a27
title: Transfer Calls to a Queue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-transfer-queue.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transfer-queue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38662fd85294da93b9665bc2a0073204737e86b6a346d0cce1c00437037905bd
products:
  - Service Cloud Voice
---

# Transfer Calls to a Queue

Transfer a call to a Salesforce queue so that a supervisor can see the transferred call waiting in the queue.

To use this feature, when transferring a call with the [Create a Voice Call Record Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm), set `initiationMethod` to `"Transfer"` and set `queue` to either the Salesforce queue object ID or the vendor’s external queue ID. See [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

