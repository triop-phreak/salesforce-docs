---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5e99d7bdb5152d1a9175edeac0cf31d135f9b274c0d46e2645e4861bed53b69
title: Use the Salesforce Voice Toolkit API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-use-toolkit-api.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-use-toolkit-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b10537a5dbceccb4c05e0a4d4d7ea1370d006e63b54a4e2aa755033972a5e91
products:
  - Service Cloud Voice
---

# Use the Salesforce Voice Toolkit API

Configure the Salesforce Voice Toolkit APIs to listen to telephony events and perform telephony actions.

To learn more about the Salesforce Voice Toolkit API, see the [Toolkit API documentation in the Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_overview.htm). The following [examples in GitHub](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ToolkitAPI) show a Lightning Web Component and an Aura component that can subscribe to and handle call events (such as CALL_STARTED, CALL_CONNECTED).

**note:** Components (such as the [Lightning Message Bridge](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_advanced_use_lightning_bridge.htm)) that implement the [`lightning:backgroundUtilityItem`](https://developer.salesforce.com/docs/component-library/bundle/lightning:backgroundUtilityItem/documentation) interface aren’t supported locations for the Salesforce Voice Toolkit API. Use this API in a component that resides on a page, or resides in a visible utility bar component.

**See Also**

- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Toolkit API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_overview.htm)
