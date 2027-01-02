---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47252a9fe9517ff3d4b8f14283750e4267d39ecd9c2951d172b20fd9a6f3ae87
title: Push Technology
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/intro/intro-push-technology.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/intro-push-technology.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aa4bcc00f89462c0b9008e5e69a1b789c48ab873325d1b2f84e0b43983b848a
products:
  - Salesforce Platform
---

# Push Technology

Push technology, also called the publish/subscribe model, transfers information that is initiated from a server to the client. This type of communication is the opposite of pull technology in which a request for information is made from a client to the server.

The information sent by the server is typically specified in advance. When using a PushTopic event, you specify the information that the client receives by creating a PushTopic with specific criteria. The client then subscribes to the PushTopic channel and is notified of events that match the PushTopic criteria. When using a platform event, you first define a platform event and its fields in Salesforce. Then you publish the platform event. The client subscribes to the platform event channel and gets notified of the published event message.

In push technology, the server pushes out information to the client after the client has subscribed to a channel of information. For the client to receive the information, the client must maintain a connection to the server (Salesforce). Streaming API uses the Bayeux protocol and CometD, so the client-to-server connection is maintained through long polling.

