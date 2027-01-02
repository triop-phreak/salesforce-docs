---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2e23846db4be6e3e512b9faea9292a087f8a0f4b1aa86465164cf0161d291de
title: Create a Client App and an AnyPoint MQ Queue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/create-client-app-mq-queue.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/create-client-app-mq-queue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ead587ab8d2e9f10c06e97388c4f211f618d9326185e0bfa42086cd3a1d9391
products:
  - Loyalty Management
---
# Create a Client App and an AnyPoint MQ Queue

Store the order requests from your POS app by creating a queue in your AnyPoint MQ (Messaging Queue) app. To create a queue, first create a client app and get the client ID and client secret. These client credentials are required when accessing the queue. Use the client id, client secret, and queue to enable integrations from Salesforce.

1. From AnyPoint MQ, create a client app, and copy the client ID and the client secret from the client app.
2. To store the request for orders from your POS app, create an AnyPoint MQ queue. For example, orders-queue.

SEE ALSO

- [_Configuring Client Apps_](https://docs.mulesoft.com/mq/mq-client-apps)
- [_Configuring Queues_](https://docs.mulesoft.com/mq/mq-queues)
