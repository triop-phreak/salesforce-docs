---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf4e3e8cbe6a54ded7ae6ddd440a98bb7b6b228d54200f9f658194cca55ab797
title: Queue Mapping and Rep Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-queue-mapping.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-queue-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ca8e53a0dbdabd814ed923e3d2af15718360b568a3421f366f860170ec1433c
products:
  - Service Cloud Voice
---

# Queue Mapping and Rep Mapping

Learn how to handle queue mapping and rep mapping.

## Queue Mapping

Partners can provide a list of queues at runtime, which can be mapped by the admin to external queues in Salesforce using contact center UI. This mapping is used when a flow executes and returns a queue. In order to provide a list of queues for the UI, the partner package has to perform the following steps:

1.  Set `partnerTransferDestinationsSupported` to `true` in the partner [`ConversationVendorInfo`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) record.
2.  Implement the Apex interface [service_cloud_voice.TransferDestinationProvider](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md).

## Rep Mapping

Partners who support user syncing are able to support rep mapping in Salesforce. There’s currently no UI to see the rep mapping, but the mapping entries are stored in `CallCenterRoutingMap` in Salesforce. This mapping is used when a flow executes and returns a rep. In order to support rep mapping, the partner package has to perform the following steps:

1.  Set `userSyncingSupported` to `true` in the partner [`ConversationVendorInfo`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) record.
2.  Implement the Apex interface [service_cloud_voice.UserSyncing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md), and return a unique user ID from the partner system in `UserSyncingResponse`.

**See Also**

- [Set Up Salesforce Voice with Partner Telephony in Your Org](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-svc-org.md)

- [_Salesforce Help:_ Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.omnichannel_flows.htm&type=5)
