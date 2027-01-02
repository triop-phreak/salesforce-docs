---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fefa072ef5eb508873a5c65da7ee40e4e20f5327fccef46e8df4717e008d07fb
title: Generate Events Using REST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/generic-streaming/generate-event-using-rest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/generate-event-using-rest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41ebd4f0f7d7275e4378b40d6ec70bda1817b9503f4254dc4d976e36cfa5680a
products:
  - Salesforce Platform
---

# Generate Events Using REST

Use the Streaming Channel Push REST API resource to generate event notifications to channel subscribers.

Prerequisites:

You use Postman to perform these steps. Before you begin, set up Postman by completing [Quick Start: Connect Postman to Salesforce](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce) in *Trailhead*.

1.  After setting up Postman and authenticating, get the streaming channel ID by performing a SOQL query using Tooling API.


    1.  In Postman, expand **REST**, and click **Query**.

    2.  Click **Params**, then for the `q` value, enter this query.

        ```nolang
        SELECT Name, ID FROM StreamingChannel
        ```

    3.  Click **Send**.

    4.  The response contains the StreamingChannel ID for `/u/notifications/ExampleUserChannel`. Note this ID for the next step.

2.  Publish an event message using the `push` REST API resource.


    1.  In Postman, expand **REST** | **SObject**, and click **SObject Create**.

    2.  Select **POST**, and append this path to the request URL after replacing \<Streaming Channel ID\> with the ID you copied earlier: `/<Streaming Channel ID>/push`.

        The full URL becomes:

        ```nolang
        {{_endpoint}}/services/data/v{{version}}/sobjects/:SOBJECT_API_NAME/<Streaming Channel ID>/push
        ```

    3.  Click **Params**, then under `Path Variables`, enter `StreamingChannel` for `SOBJECT_API_NAME`.

    4.  Click **Body**, and enter this body value.

        ```nolang
        { 
          "pushEvents": [
          {
            "payload": "Broadcast message to all subscribers", 
            "userIds": [] 
          }
          ]
        }
        ```

    5.  Click **Send**.

        The request sends the event to all subscribers on the channel. You receive the notification with the payload text in your Java client. The REST method response indicates the number of subscribers the event was sent to (in this case, –1, because the event was set to broadcast to all subscribers).


## Result

This example shows the notification message received.

```xml
{
  "clientId":"a1ps4wpe52qytvcvbsko09tapc",
  "data":{
    "event":{
      "createdDate":"2016-03-29T19:05:28.334Z",
      "replayId":55
    },
    "payload":"Broadcast message to all subscribers"
  },
  "channel":"/u/notifications/ExampleUserChannel"
}
```

You’ve successfully sent a notification to a subscriber using generic streaming. You can specify the list of subscribed users to send notifications to instead of broadcasting to all subscribers. Also, you can use the GET method of the Streaming Channel Push REST API resource to get a list of active subscribers to the channel.

