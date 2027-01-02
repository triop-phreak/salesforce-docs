---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51f77488da8fa2d95d3dc493c0ca01eba044dc345737708666b6061a74c93f0c
title: "Step 5: Test the PushTopic Channel"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-interactive-vfp-test-pushtopic-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-test-pushtopic-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53e7bbe7793fac4cea1996fd8e493b79a9bb3c5847e43fe297e025d7798aafad
products:
  - Salesforce Platform
---

# Step 5: Test the PushTopic Channel

1.  To load the Visualforce page in a web browser, click **Preview** on the Visualforce page editor:

2.  In the text box, enter the channel name: /topic/InvoiceStatementUpdates.

3.  To subscribe to the channel, click **Subscribe**.

4.  Create or modify an invoice statement in a different browser tab. The page displays some debug messages and event notifications. The output resembles the following:

    ```nolang
    DEBUG: Handshake Successful: {
      "ext":{"replay":true,"payload.format":true},
      "minimumVersion":"1.0",
      "clientId":"41kdiuvgig2tfxdh9weakuiwyh",
      "supportedConnectionTypes":["long-polling"],
      "channel":"/meta/handshake",
      "id":"1","version":"1.0","successful":true,"reestablish":false}

    DEBUG: Connection Successful : {
      "clientId":"41kdiuvgig2tfxdh9weakuiwyh",
      "advice":{
        "interval":2000,"multiple-clients":true,"reconnect":"retry",
        "timeout":110000},"channel":"/meta/connect","id":"2",
        "successful":true}

    DEBUG: Subscribe Successful /topic/InvoiceStatementUpdates:
    {"clientId":"41kdiuvgig2tfxdh9weakuiwyh","channel":"/meta/subscribe",
     "id":"15","subscription":"/topic/InvoiceStatementUpdates","successful":true}

    {
      "event": {
        "createdDate": "2017-05-16T23:05:50.173Z",
        "replayId": 1,
        "type": "created"
      },
      "sobject": {
        "Description__c": "New invoice.",
        "Id": "a00D0000009YbwQIAS",
        "Status__c": "Open",
        "Name": "INV-0001"
      }
    }
    _____________

    {
      "event": {
        "createdDate": "2017-05-16T23:06:11.529Z",
        "replayId": 2,
        "type": "updated"
      },
      "sobject": {
        "Description__c": "New invoice.",
        "Id": "a00D0000009YbwQIAS",
        "Status__c": "Negotiating",
        "Name": "INV-0001"
      }
    }
    _____________
    ```

    The debug messages contain information about the subscription status. The first event notification shows the notification data when an invoice statement is created. The second notification shows the notification data when an invoice statement is updated.

Click **Unsubscribe** to unsubscribe from the channel and stop receiving notifications.
