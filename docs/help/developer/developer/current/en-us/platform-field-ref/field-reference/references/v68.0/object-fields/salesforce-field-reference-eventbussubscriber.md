---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf4a5726d29ac5e7a47f1ca5561f331d1edbb0cf8311ef8cd429c3ba706fb1e4
title: EventBusSubscriber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-eventbussubscriber.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-eventbussubscriber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1904172f2d526157227f4ea511c7faea48807e8b5a0938faa0b18c6ca9037d94
products:
  - Salesforce Platform
---

# EventBusSubscriber

Represents a trigger, process, or flow that’s subscribed to a platform event or a change data capture event. Doesn’t include CometD or Pub/Sub API subscribers.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EventBusSubscriber](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventbussubscriber.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Event ID|id| |18| | |
|`IsPartitioned`|Is Partitioned|boolean| | | | |
|`LastError`|Last Error Message|string| |255| | |
|`LastProcessed`|Last Processed|string| |1000| | |
|`LastPublished`|Last Published|string| |1000| | |
|`Name`|Subscriber Name|string| |80| | |
|`Position`|Position|int|9| | | |
|`Retries`|Retry Attempts|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`Tip`|Tip|int|9| | | |
|`Topic`|Topic|string| |80| | |
|`Type`|Type|string| |80| | |

