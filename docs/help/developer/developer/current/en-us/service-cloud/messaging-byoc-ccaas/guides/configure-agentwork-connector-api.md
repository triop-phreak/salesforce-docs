---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27c1684207536f8066eb251d53dcdc8aeae621f274ba653560d7d09b47e205cd
title: Configure the AgentWork Connector API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/configure-agentwork-connector-api.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/configure-agentwork-connector-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5b0762654584bf187a2ca88debff21665a2b39e5c510418aa06deef3e755330
products:
  - Digital Engagement
---
# Configure the AgentWork Connector API

Bring Your Own Channel for CCaaS introduces the AgentWork Connector API class object and the onAgentWork Connector API method. AgentWork is a Salesforce object that automatically gets created when the routing system finds a potential rep to handle the work item. It contains information about the work item and the routing status.
AgentWork goes through different routing lifecycle stages in Salesforce. Whenever a work item routing status changes, such as when the work item is accepted, assigned, declined, closed, or completed, the partner system is notified of these changes via the onAgentWorkEvent(agentWork) method. AgentWork displays information about the agentWork object that’s passed in to the onAgentWork API.

```json
onAgentWorkEvent(agentWork) {
return this.executeAsync("onAgentWorkEvent", agentWork);
```

See the [vendor-sdk.js](https://github.com/salesforce-misc/byo-demo-connector/blob/main/src/main/vendor-sdk.js) file in GitHub for a sample implementation of the AgentWork Connector API.

The agentWork payload contains the following values:

- `workEvent` - The type of AgentWork event. Possible event type values from WORK_EVENT include: ACCEPTED, ASSIGNED, DECLINED, CLOSED, COMPLETED, PAUSED, and UNPAUSED.
- `workId` - The unique ID of the AgentWork record.
- `workItemId` - The unique ID of the associated `MessagingSession` record.

  The AgentWork Connector API is only available for Bring Your Own Channel for CCaaS. To configure voice-related agent work events, use the Connector API to configure the Voice Connector API methods, such as acceptCall, declineCall, decline.

**See Also**

- _Service Connector API Reference_: [AgentWork](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-agentwork.html)
