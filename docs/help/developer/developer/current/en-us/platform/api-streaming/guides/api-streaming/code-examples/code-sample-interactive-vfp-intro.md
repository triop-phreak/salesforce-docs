---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 345b02598a0c3161fa73131fde7efdecdfae61d194a53338389a9815b30f80e4
title: "Example: Interactive Visualforce Page without Replay"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-interactive-vfp-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c0b5c65a395cb5ef4a1e2fc02ee9678b3722553e51ce205ea41030f9d66c095
products:
  - Salesforce Platform
---

# Example: Interactive Visualforce Page without Replay

The interactive Visualforce example shows you how to implement Streaming API from a Visualforce page. The sample uses the Dojo library and CometD to subscribe to PushTopic events.

On the Visualforce page, you enter the name of the PushTopic channel you want to subscribe to and click **Subscribe** to receive notifications on the page. Click **Unsubscribe** to unsubscribe from the channel and stop receiving notifications.

**note:** This sample doesn’t use the replay extension and can’t receive past events.

-   **[Prerequisites](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-prereqs.md)**  


    You need access and appropriate permissions to complete the code example.

-   **[Step 1: Create an Object](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-create-object.md)**  


    Create an Invoice Statement object from the user interface.

-   **[Step 2: Create a PushTopic](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-create-pushtopic.md)**  


    Use the Developer Console to create the PushTopic record that contains a SOQL query. Event notifications are generated for updates that match the query.

-   **[Step 3: Create the Static Resources](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-create-static-resources.md)**  

-   **[Step 4: Create a Visualforce Page](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-create-vf-page.md)**  

-   **[Step 5: Test the PushTopic Channel](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-test-pushtopic-channel.md)**  


