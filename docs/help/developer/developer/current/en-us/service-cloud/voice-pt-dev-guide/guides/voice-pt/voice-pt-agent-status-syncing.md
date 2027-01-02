---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ba7ab93b534bcdb76a976c477a5e130c32816910a9bbb5b5291a083b4462c37
title: Two-Way Rep Status Syncing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-agent-status-syncing.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-agent-status-syncing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fc8c57624d392573ee207f6b3c6970a8dac0cccebf24aa908f4195f5a99f1bf
products:
  - Service Cloud Voice
---

# Two-Way Rep Status Syncing

Rep status (that is, rep presence) can be changed from the Omni-Channel widget, which sends status information to the partner connector. We added the ability to change the rep status from the connector, which passes status information back to Salesforce.

For example, a telephony partner system can have scheduled time breaks for the reps where the partner wants to change the rep status in Omni accordingly. If a rep is on a call, status change is ignored and doesn’t have any impact. In order to support complete two-way syncing of the status between Omni and the telephony system, the telephony system must persist a table with mapping between the Salesforce status ID and the partner status.

When the connector loads, the `init()` API is called, and the argument `callCenterConfig` contains a JSON field called `userPresenceStatuses` that can be parsed into a map of `statusId: statusInfo`. For example:

```javascript
{
    "0": {
        "statusName": "Offline",
        "hasChannels": "false",
        "isOffline": "true",
        "statusId": "0"
    },
    "0N5xx0000004CSO": {
        "statusName": "Available",
        "hasChannels": "true",
        "isOffline": "false",
        "statusId": "0N5xx0000004CSO"
    },
    "0N5xx0000004D56": {
        "statusName": "Away",
        "hasChannels": "false",
        "isOffline": "false",
        "statusId": "0N5xx0000004D56"
    },
    "0N5xx0000004D3U": {
        "statusName": "Busy",
        "hasChannels": "false",
        "isOffline": "false",
        "statusId": "0N5xx0000004D3U"
    }
}
```

The statusId 0 is reserved for the `Offline` status. Other statusIDs represent Salesforce Omni-Channel presence statuses that are available for the user.

The statusInfo fields are:

- `statusName`: The name of the status.
- `hasChannels`: `false` indicates that the status is busy or offline. `true` indicates that it’s routable by a channel.
- `isOffline`: `true` indicates that it’s an offline status (with statusId 0).
- `statusId`: Salesforce status ID

In order to invoke the status change from the connector, call `publishEvent()` with the event `SET_AGENT_STATUS` and the required status ID. For example:

```javascript
Const statusId = "0N5xx0000004D3U";
publishEvent({ eventType: "SET_AGENT_STATUS", payload: new AgentStatusInfo({ statusId }) });
```

To change the status to offline:

```javascript
Const offlineStatusId = "0";
publishEvent({ eventType: "SET_AGENT_STATUS", payload: new AgentStatusInfo({ statusId: offlineStatusId })});
```

See [`setAgentStatus()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentstatus.html) for information on how to update the vendor rep status when the Omni-Channel status changes.

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)
