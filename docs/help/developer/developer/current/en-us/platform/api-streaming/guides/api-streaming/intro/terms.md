---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 233db93d39bf6c4ae938f4e2945b027393c1bf04948849d781c5a311b8051691
title: Streaming API Terms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/intro/terms.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/terms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a56b125166f9c6586a5fc93c3b9233eef934851446f738398ee138bc379572eb
products:
  - Salesforce Platform
---

# Streaming API Terms

Learn about terms used for Streaming API.

|Term|Description|
|----|-----------|
|Event|The creation, update, delete, or undelete of a record. Each event might trigger a notification.|
|Notification|A message in response to an event. The notification is sent to a channel to which one or more clients are subscribed.|
|PushTopic|A PushTopic triggers notifications for changes in Salesforce records resulting from a create, update, delete, or undelete operation. A PushTopic notification is based on the criteria that you specify in the PushTopic record and the SOQL query that you define. Only the fields specified in the query are included in the notification. The PushTopic defines a subscription channel.|
|Channel|A stream of events to which a client can subscribe to receive event notifications.|
|Event Bus|A conduit in which a publisher sends an event notification. Event subscribers subscribe to a channel in the event bus to receive event notifications. The event bus supports replaying stored event messages.|
|Platform Event|A Salesforce entity that represents the definition of the custom data that you send in a platform event message. You create a platform event and define its fields in Salesforce. The subscription channel is based on the platform event name.|
|Change Data Capture Event|Similar to a PushTopic, Change Data Capture triggers notifications for changes in Salesforce records resulting from a create, update, delete, or undelete operation. Unlike a PushTopic, Change Data Capture sends all changed fields of a record and doesn’t require you to specify the fields in a query. Also, Change Data Capture sends information about the change in headers.|

