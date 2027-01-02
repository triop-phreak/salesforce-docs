---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc2b8526839b1e96e36e14afd3b55cd46a43781e4f50f449d02a49fc19669a4e
title: Omni-Channel Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-omni-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-omni-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1bc62eebebf9a2d02a300ad764f9cd63abbcbad609c2379c0628df9b0a79a0a
products:
  - Salesforce Platform
---

# Omni-Channel Action

Create a `PendingServiceRouting` record used for Omni-Channel skills-based routing.

For more information about skills-based routing, see [Skills-Based Routing for Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_skills_based_routing.htm) in Salesforce Help.

This object is available in API version 44.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/`actions/standard/skillsBasedRouting

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|ID|Required. ID of the Salesforce record to be routed by Omni-Channel.|
|`routingConfigId`|ID|Required. ID of the [`QueueRoutingConfig`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_queueroutingconfig.htm) record to be used by Omni-Channel.|
|`skillIdList`|string|Optional. Comma-separated list of [`Skill`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_skill.htm) IDs. Maximum number of skills is 25.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`pendingServiceRoutingId`|ID|ID of the new [`PendingServiceRouting`](https://developer.salesforce.com/docs/atlas.en-us.omni_channel_dev.meta/omni_channel_dev/sforce_api_objects_pendingservicerouting.htm) record, if the request was successful.|

## Usage

**Sample Input**

The following code sample attempts to create a `PendingServiceRouting` record using a work record (`recordId`), the routing configuration (`routingConfigId`), and two skills (`skillIdList`).

```apex
{
  "inputs": [{
      "recordId":"400B0000004GGUUIA4",
      "routingConfigId":"0K8B0000000CbgZKAS",
      "skillIdList":"0C4B00000008QImKAM,0C4B0000000CcR1KAK"
  }]
}
```

**Sample Output**

The following code sample illustrates a response after a successful request.

```apex
[
  {
    "actionName":"skillsBasedRouting",
    "errors":null,
    "isSuccess":true,
    "outputValues":{
      "pendingServiceRoutingId":"0JRB0000000TWA2"
    }
  }
]
```

