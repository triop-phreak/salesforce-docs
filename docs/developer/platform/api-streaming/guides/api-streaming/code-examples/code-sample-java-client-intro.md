---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a419ff28fb7cddca61f1feb68226297e9301f6a51293d548e20a2d9a47b0219f
title: "Example: Subscribe to and Replay Events Using a Java Client (EMP Connector)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-java-client-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-client-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccc49702c684f82480492d39dff6bb100682e75cd26d443ffda8429a05d9cc50
products:
  - Salesforce Platform
---

# Example: Subscribe to and Replay Events Using a Java Client (EMP Connector)

The Java sample uses a library called Enterprise Messaging Platform (EMP) Connector. EMP Connector is a thin wrapper around the CometD library. It hides the complexity of creating a CometD client and subscribing to Streaming API in Java. The example subscribes to a channel, receives notifications, and supports replaying events with durable streaming.

**important:** The EMP Connector sample is deprecated and will be archived in the future. The EMP Connector code is an example only and isn’t intended for production environments. It hasn’t been rigorously tested nor performance tested for throughput and scale.

Are you looking for a code sample for subscribing to platform events and change events? Check out the [Java Quick Start for Pub/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/qs-java-quick-start.html) in the *Pub/Sub API Guide*.

The CometD-based subscription mechanism in EMP Connector can receive any type of Salesforce event. Just pass in the channel name of the desired event. For example, the events that EMP Connector can receive include:

-   Platform events
-   Change Data Capture events
-   PushTopic events (legacy)
-   Generic events (legacy)

EMP Connector is based on Java and uses CometD version 3.1.0. It supports username and password authentication and OAuth bearer token authentication.

**note:** The example requires API version 37.0 or later. For a code example that supports earlier API versions, refer to an earlier version of this documentation.

-   **[Prerequisites](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-prereqs.md)**  


    You need access and appropriate permissions to complete the code example.

-   **[Step 1: Create an Object](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-create-object.md)**  


    Create an Invoice Statement object from the user interface.

-   **[Step 2: Create a PushTopic (Legacy)](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-create-pushtopic.md)**  


    Create a PushTopic in the Developer Console. Event notifications are generated for updates that match the query.

-   **[Step 3: Download and Build the Project](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-download-jars.md)**  


    Before you can run the connector examples, download the Java source files and build the Java project.

-   **[Step 4: Use the Connector with Username and Password Login](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-add-source.md)**  


    Now that you’ve downloaded and built EMP Connector, use it to connect to CometD and subscribe to the PushTopic.

-   **[(Optional) Step 5: Use the Connector with OAuth Bearer Token Login](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-add-source-oauth.md)**  


    You can use the connector with OAuth authentication as an alternative to username and password authentication. This step is optional and requires an OAuth token.

-   **[Learn More About EMP Connector](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-emp-connector.md)**  


    Let’s take a closer look at the components of EMP Connector.


**See Also**  


-   [*Platform Events Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro_emp.htm)
-   [*Change Data Capture Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm)

