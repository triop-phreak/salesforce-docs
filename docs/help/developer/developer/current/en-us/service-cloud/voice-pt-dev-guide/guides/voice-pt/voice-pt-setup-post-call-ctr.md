---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56ee913f30e4e945eeae6b22fe745c743728a19e649cfac5ed2376ba79539ddb
title: Post-Call Contact Record Sync with the Update VoiceCall API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-setup-post-call-ctr.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-post-call-ctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea95a8826fb6eb3c0205875b7b756911554990613f5e63aedea1283a0c781c9c
products:
  - Service Cloud Voice
---

# Post-Call Contact Record Sync with the Update VoiceCall API

This API updates a VoiceCall record after the call has ended. Use this API to update call-related parameters that are unavailable during the VoiceCall creation stage, such as callDuration and numberOfHold.

The Update VoiceCall API is an asynchronous operation. You can’t query for the status of the API call. To learn more, see [Update VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm).

The parameter `disconnectReason` indicates the reason the call was disconnected. When a caller schedules a callback and then disconnects, the `disconnectReason` must be set as `CALLBACK`. Without this setting the initial call will be classified incorrectly as abandoned.

For production orgs you can use the Salesforce Voice REST API: `https://{org_domain_name}.my.salesforce-scrt.com/telephony/v1`.

Use the org domain name as defined in the first step of [Set Up Single Sign-On](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sso.md).

This API uses JWT authorization to communicate with Salesforce.

**See Also**  


-   [*Voice Implementation Guide:* Update VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm)

