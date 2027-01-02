---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e032cb4f16b6926b9a6c845467841e1ecd4fe11f7dd6a450c7b9f42d58d0dc67
title: Tracked Communication Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-tracked-communication-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-tracked-communication-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b732d04bdf34c8cb94e81f0a6b82e3f25e0551f62b8cc4843a4314503e29a03
products:
  - Life Sciences
---

# Tracked Communication Output

Output representation of tracked communications for a care request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`categories`|String[]|The categories of the communication.|Big, 57.0|57.0|
|`communicator​Reference`|String|The individual sending this communication request.|Big, 57.0|57.0|
|`contextReference`|String|The clinical encounter for which the communication is created.|Big, 57.0|57.0|
|`mediums`|String[]|The mediums of the communication request.|Big, 57.0|57.0|
|`name`|String|The name of the communication request.|Big, 57.0|57.0|
|`notes`|String[]|The comments made about the communication request.|Big, 57.0|57.0|
|`occurrenceEnd​DateTime`|String|The date by when the communication is expected to end.|Big, 57.0|57.0|
|`occurrenceStart​DateTime`|String|The date from when the communication is expected to be sent.|Big, 57.0|57.0|
|`payloads`|[Payload Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-pay-load-output.md)[]|Represents details of the communication.|Big, 57.0|57.0|
|`priority`|String|The priority of the communication.|Big, 57.0|57.0|
|`reasonCodes`|String[]|The codes that represent the reason for the communication.|Big, 57.0|57.0|
|`recipients`|String[]|The recipients of the communication.|Big, 57.0|57.0|
|`replacedItems`|String[]|The parent TrackedCommunication records to which the details are being added.|Big, 57.0|57.0|
|`requesterReference`|String|The requester of the communication.|Big, 57.0|57.0|
|`status`|String|The status of the communication.|Big, 57.0|57.0|
|`statusReason`|String|The reason for the status of the communication.|Big, 57.0|57.0|
|`subject`|String|The patient for whom the communication is created.|Big, 57.0|57.0|
|`type`|String|The type of the communication.|Big, 57.0|57.0|

