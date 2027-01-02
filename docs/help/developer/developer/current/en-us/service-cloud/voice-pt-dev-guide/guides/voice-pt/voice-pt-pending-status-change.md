---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddafda0f96a2e0dc056da7ea00ad4ffea7f97cc395f243360dfaa65028895766
title: Change Status While on a Call
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-pending-status-change.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-pending-status-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65940c20c9703ef8328bee6c4419226f7434a4d532f97c8e9b7205f896e543e6
products:
  - Service Cloud Voice
---

# Change Status While on a Call

With the pending status change feature, reps can change their Omni-Channel status while on a call.

To use this feature, set the value of `hasPendingStatusChange` in `CapabilitiesResult` to `true`. After Salesforce receives a value of `true` from the `getCapabilities()` method, the Omni-Channel status change button is enabled for reps during a call.

Then, when `setAgentStatus` requests are made, Salesforce supports an additional parameter, `enqueueNextState`, and the vendor can implement the enqueue status change feature to support this behavior.

**tip:** As of Winter ‘24 and later, reps can also change their Omni-Channel status after AgentWork is assigned but before they accept or decline the call. Partners must listen for and handle the SET_AGENT_STATUS event during this period between CALL_STARTED and CALL_CONNECTED.

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

