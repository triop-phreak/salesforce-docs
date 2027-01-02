---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88f6c49d56209e19917f07c2abab50b67e7c58ddcf439d057fda16e6fe17822d
title: Route Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-route.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-route.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6ace94b743e8f99345f62a1a219002ad2af3b17ffa6562f24cfefe2f21025de
products:
  - Service Cloud Voice
---



# Route Calls

This section provides guidelines related to routing calls.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- \*\*[Omni-Channel Flow for Salesforce Voice with Partner Telephony](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-flow.md)


    Run an Omni-Channel flow using the Salesforce Voice Telephony Integration REST API.

- **[Add Contact Center Channels to Enable Routing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-automated-phone-list.md)**


    Create a phone channel to let customers configure call routing for voice calls and to determine when to create an End User record. After creating a phone channel, you can set up a caller ID tool to create or reuse an End User record. You can also choose whether to associate the End User record with the number dialed.

- **[Queue Mapping and Rep Mapping](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-queue-mapping.md)**


    Learn how to handle queue mapping and rep mapping.

- **[Enable the Voice Extension Page in Lightning App Builder](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voice-extension-flexipage.md)**


    Configure this feature so administrators can add custom voice controls to their Omni-Channel softphones using the Voice Extension FlexiPage in the Lightning App Builder.

- **[Understand Rep Statuses](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-understand-agent-statuses.md)**


    See how `setAgentStatus()` is called from the Salesforce core to the connector when a rep performs an action in the Salesforce phone control panel.

- **[Two-Way Rep Status Syncing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-agent-status-syncing.md)**


    Rep status (that is, rep presence) can be changed from the Omni-Channel widget, which sends status information to the partner connector. We added the ability to change the rep status from the connector, which passes status information back to Salesforce.

- **[Handling Missed Calls and Call Errors](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-handled-missed-calls.md)**


    Voice calls can end when a rep misses the call, when the user ends the call mid-conversation, or when the call is in an error state. This topic explains how missed voice calls, including inbound, outbound, transfer, and callback calls, and call errors are handled.

- **[External Routing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-external-routing.md)**


    While Salesforce Voice uses Omni-Channel routing capabilities, in a partner telephony integration Salesforce typically handles the creation of AgentWork records for voice calls based on call events sent by the partner.

- **[Unified Routing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-unified-routing.md)**


    Salesforce uses Unified Routing to handle the routing of inbound and outbound voice calls, skills-based call routing, and call transfers to the reps. Configure unified routing so that the admins can enable the feature. You can choose whether to include this feature in the managed package.
