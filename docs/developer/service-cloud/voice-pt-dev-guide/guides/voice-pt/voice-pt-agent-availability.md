---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 928096c5ab14ae760976cb76573993895584afed9a62585b0d3f27ff4c77dff4
title: Agent Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-agent-availability.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-agent-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8315217a8da73d49355ec78410ecb742bdd0b10067321b1274b69e3c1030da19
products:
  - Service Cloud Voice
---

# Agent Availability

Salesforce Voice with Partner Telephony supports showing agent availability in the Omni-Channel transfer UI.

Salesforce Voice with Partner Telephony supports showing agent availability in the Omni-Channel transfer UI. There are two options for showing agent availability, depending on the routing type.

1.  **Vendor-Provided Availability**. If a partner wants to provide availability data as part of the phone book contacts for transfer, they can provide the agent availability as a new availability field on the Contact object. This value is shown in the UI as an availability icon. In order for the Transfer UI to use the vendor-provided availability, the connector also must set `hasAgentAvailability` to `true` in the `AgentConfigResult`.

    **note:** Vendor-provided availability is not supported in unified routing.

2.  **Salesforce-Provided Availability**. If the partner doesn’t provide agent availability as part of the phone book contacts (`hasAgentAvailability` is `false` in `AgentConfigResult`), Salesforce tries to map the phone book contacts to Salesforce agents in the current org and calculates the availability. This agent mapping is done based on the `CallCenterRoutingMap` entries (see Agent Mapping above). If there are matches, Salesforce shows the agent availability for matched agents. For unified routing, Salesforce provides agent availability exclusively. The agent available is calculated based on the following criteria:

    - Available—Agent is available for the Voice channel and has 100% percent capacity available
    - Busy—Agent isn’t available for the Voice channel
    - Offline—Agent is offline in Omni-Channel

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)
