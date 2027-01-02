---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82f8265acca0d89562f6bf6840d352232997a1d39a8024aabc16565f3c98490e
title: Bring Your Own Channel for CCaaS Outbound Event Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/references/outbound-event-reference.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/references/byoc-ccaas-outbound-event-reference/outbound-event-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 092d68f17afbf1c6c0274ef4c4571e443a4a65063ead7a280115d7f0433ef967
products:
  - Digital Engagement
---
# Bring Your Own Channel for CCaaS Outbound Event Reference

{% include "../../shared/byo/outbound-event-reference.md" %}

## RoutingRequested Event

If the integration uses partner-controlled routing (`ConversationChannelDefinition.routingOwner` is `Partner`), the RoutingRequested event tracks information for transfer or conference functionality. If a rep indicates that they want to transfer a messaging session or add another rep (conference), a RoutingRequested event fires. The payload indicates whether the rep chooses to route to another rep, queue, flow, or external contact.

To support transfer and conference for your integration, consuming the RoutingRequested event is required.

### RoutingRequested Event Sample Payloads

```json
{
  "eventType": "RoutingRequested",
  "payload": {
    "channelAddressIdentifier": "ffb90fa9-b541-4f18-82f6-3e6d7372ffd6",
    "recipient": {
      "appType": "custom",
      "subject": "dena1",
      "role": "EndUser"
    },
    "payload": {
      "conversationIdentifier": "1ff84ce1-0d98-448f-8630-65eb91abae4a",
      "routingParameters": {
        "queueId": null,
        "channelData": "{\"eventId\":\"5b909963-fca6-4597-8104-575d598d3e13\",\"routerParticipantSubject\":\"30a46511-5a5a-4b19-9320-a37a363fc43a\",\"routingType\":\"Transfer\",\"conversationId\":\"1ff84ce1-0d98-448f-8630-65eb91abae4a\"}",
        "isTransfer": true,
        "routingConfigId": null,
        "userId": "id2",
        "isFallbackOnPsrNotCreated": null,
        "serviceChannelId": null,
        "isEstimatedWaitTimeRequested": null,
        "skillsList": [],
        "botId": null,
        "flowId": null,
        "isScrt2": true,
        "isUserRequired": true
      },
      "routingType": "Transfer",
      "workRecordId": null
    }
  }
}
```

```json
{
  "eventType": "RoutingRequested",
  "payload": {
    "channelAddressIdentifier": "ffb90fa9-b541-4f18-82f6-3e6d7372ffd6",
    "recipient": {
      "appType": "custom",
      "subject": "dena1",
      "role": "EndUser"
    },
    "payload": {
      "conversationIdentifier": "1ff84ce1-0d98-448f-8630-65eb91abae4a",
      "routingParameters": {
        "queueId": "id21",
        "channelData": "{\"eventId\":\"a5ab0ccf-4f3a-43b9-bc6c-e71c9a00b474\",\"routerParticipantSubject\":\"f94b9eab-1a1b-4516-97ba-dc25502c9b4a\",\"routingType\":\"Transfer\",\"conversationId\":\"1ff84ce1-0d98-448f-8630-65eb91abae4a\"}",
        "isTransfer": true,
        "routingConfigId": null,
        "userId": null,
        "isFallbackOnPsrNotCreated": null,
        "serviceChannelId": null,
        "isEstimatedWaitTimeRequested": null,
        "skillsList": [],
        "botId": null,
        "flowId": null,
        "isScrt2": true,
        "isUserRequired": null
      },
      "routingType": "Transfer",
      "workRecordId": null
    }
  }
}
```

```json
{
  "eventType": "RoutingRequested",
  "payload": {
    "channelAddressIdentifier": "ffb90fa9-b541-4f18-82f6-3e6d7372ffd6",
    "recipient": {
      "appType": "custom",
      "subject": "dena1",
      "role": "EndUser"
    },
    "payload": {
      "conversationIdentifier": "1ff84ce1-0d98-448f-8630-65eb91abae4a",
      "routingParameters": {
        "queueId": null,
        "channelData": "{\"eventId\":\"057a82dd-46f6-4432-a77a-fc5558242ce6\",\"routerParticipantSubject\":\"a83b05ed-d0d3-4f9c-865e-6bd1bccc2281\",\"routingType\":\"Transfer\",\"conversationId\":\"1ff84ce1-0d98-448f-8630-65eb91abae4a\"}",
        "isTransfer": true,
        "routingConfigId": null,
        "userId": null,
        "isFallbackOnPsrNotCreated": null,
        "serviceChannelId": null,
        "isEstimatedWaitTimeRequested": null,
        "skillsList": [],
        "botId": null,
        "flowId": "300fi700004Y4VEAA0",
        "isScrt2": true,
        "isUserRequired": null
      },
      "routingType": "Transfer",
      "workRecordId": null
    }
  }
}
```

```json
{
  "eventType": "RoutingRequested",
  "payload": {
    "channelAddressIdentifier": "ffb90fa9-b541-4f18-82f6-3e6d7372ffd6",
    "recipient": {
      "appType": "custom",
      "subject": "dena1",
      "role": "EndUser"
    },
    "payload": {
      "conversationIdentifier": "1ff84ce1-0d98-448f-8630-65eb91abae4a",
      "routingParameters": {
        "queueId": null,
        "channelData": "{\"eventId\":\"c0315254-ea15-44e2-9778-4b4e5b221f48\",\"routerParticipantSubject\":\"80577900-eb4c-4108-a545-74e7127fc65e\",\"routingType\":\"Transfer\",\"conversationId\":\"1ff84ce1-0d98-448f-8630-65eb91abae4a\"}",
        "isTransfer": true,
        "routingConfigId": null,
        "userId": "id41",
        "isFallbackOnPsrNotCreated": null,
        "serviceChannelId": null,
        "isEstimatedWaitTimeRequested": null,
        "skillsList": [],
        "botId": null,
        "flowId": null,
        "isScrt2": true,
        "isUserRequired": true
      },
      "routingType": "Transfer",
      "workRecordId": null
    }
  }
}
```

## RoutingResult Event

If the integration uses partner-controlled routing (`ConversationChannelDefinition.routingOwner` is `Partner`), the RoutingResult event tracks results of routing requests for transfer or conference. If a rep requests a transfer or conference, the partner system has 60 seconds to finish routing. If routing finishes within 60 seconds, partners call the [Track Routing Status of a Conversation API](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-routingResult.html) (`POST /api/v1/routingResult`) with success or failure. If the partner system doesn‘t finish routing within 60 seconds, the routing request times out, and the RoutingResult event with error details fires.

To support canceling in progress or incomplete routing for transfer and conference, consuming the RoutingResult event is required.

### Sample RoutingResult Event Payload

```json
{
  "eventType": "Interaction",
  "payload": {
    "recipient": {
      "appType": "custom",
      "subject": "dena1",
      "role": "EndUser"
    },
    "conversationIdentifier": "1ff84ce1-0d98-448f-8630-65eb91abae4a",
    "channelAddressIdentifier": "ffb90fa9-b541-4f18-82f6-3e6d7372ffd6",
    "payload": {
      "senderDisplayName": "Automated Process",
      "identifier": "9ffe8b4e-dfb7-40dd-9d4c-156d1b398d94",
      "entryType": "RoutingResult",
      "entryPayload": {
        "entryType": "RoutingResult",
        "id": "9ffe8b4e-dfb7-40dd-9d4c-156d1b398d94",
        "workOwnerId": null,
        "estimatedWaitTime": null,
        "initiator": null,
        "recordId": null,
        "errorMessages": ["Routing request timed out."],
        "pendingServiceRoutingId": null,
        "skipRouterCPRemovalIfNoRoutingFailures": false,
        "routingType": "Transfer",
        "failureReason": null,
        "failureType": "RoutingError",
        "isExternallyRouted": true,
        "cancelReason": null,
        "routingConfigurationDetails": null
      },
      "modality": "Messaging",
      "sender": {
        "appType": "conversation",
        "subject": "005fi700000hYqX",
        "role": "System"
      },
      "recipients": {
        "secondary": null,
        "hidden": null,
        "primary": null
      },
      "transcriptedTimestamp": 1772490220184,
      "clientTimestamp": 1772490219768,
      "clientDuration": 0
    }
  }
}
```

## See Also

- _GitHub_: [Outbound Custom Event Payloads](https://github.com/salesforce-misc/interaction-service-apis/blob/main/outbound-custom-event-payload.yaml)
