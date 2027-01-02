---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c06e78d005207231d058e2588d7cafe9a89c216234314b1ba4ea1232b423378
title: Obtain Apex Trigger Subscribers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-get-trigger-subscribers.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-get-trigger-subscribers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b19250b61801a393165aaa86943d5ddef942afff3b86a2bedb80865ad846c6d
products:
  - Salesforce Platform
---

# Obtain Apex Trigger Subscribers

To get information about the triggers that are subscribed to change events, query the EventBusSubscriber standard object using SOQL. EventBusSubscriber contains information about Apex triggers but not CometD or Pub/Sub API subscribers.


## Example

This example SOQL query selects several fields from EventBusSubscriber. For more information about EventBusSubscriber fields, see [EventBusSubscriber](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventbussubscriber.htm) in the *Object Reference for Salesforce and Lightning Platform*.

```nolang
SELECT ExternalId, Name, Topic, Position, Status, Tip, Type FROM EventBusSubscriber
```

The returned result shows that there are two Apex triggers subscribed to change events. One trigger is subscribed to AccountChangeEvent and one to ContactChangeEvent.

|ExternalId|Name|Topic|Position|Status|Tip|Type|
|----------|----|-----|--------|------|---|----|
|01q2J000000g0kb|MyAccountChangeTrigger|AccountChangeEvent|226751|Running|-1|ApexTrigger|
|01q2J000000g0kg|MyContactChangeTrigger|ContactChangeEvent|226752|Running|-1|ApexTrigger|

You can filter the query results by using a WHERE clause. For example, this query filters by the topic ContactChangeEvent.

```nolang
SELECT ExternalId, Name, Topic, Position, Status, Tip, Type FROM EventBusSubscriber 
WHERE Topic='ContactChangeEvent'
```

The query returns only the trigger subscribers to ContactChangeEvent, in this case, one trigger.

|ExternalId|Name|Topic|Position|Status|Tip|Type|
|----------|----|-----|--------|------|---|----|
|01q2J000000g0kg|MyContactChangeTrigger|ContactChangeEvent|226752|Running|-1|ApexTrigger|

