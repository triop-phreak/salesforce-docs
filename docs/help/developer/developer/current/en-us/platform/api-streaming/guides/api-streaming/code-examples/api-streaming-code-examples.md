---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3dda13b9359dbcadff99e42190057a81d72a1a81f2e571ae3e9518c6dfa1dd
title: Code Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/api-streaming-code-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/api-streaming-code-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a0c54e3146531d76bd7bfc1e2aa501401ebcb19a421d33c9bf141e4e4ca7ccf
products:
  - Salesforce Platform
---

# Code Examples

Check out code examples for streaming events in Java, Aura components, and Visualforce.

-   **[Example: Subscribe to and Replay Events Using a Java Client (EMP Connector)](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-client-intro.md)**  


    The Java sample uses a library called Enterprise Messaging Platform (EMP) Connector. EMP Connector is a thin wrapper around the CometD library. It hides the complexity of creating a CometD client and subscribing to Streaming API in Java. The example subscribes to a channel, receives notifications, and supports replaying events with durable streaming.

-   **[Example: Subscribe to and Replay Events Using a Lightning Component](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-lightning-cmp.md)**  


    Subscribe to event streaming channels with the `empApi` component in your Lightning web component or Aura component. The `empApi` component provides access to methods for subscribing to a streaming channel and listening to event messages.

-   **[Example: Interactive Visualforce Page without Replay](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-intro.md)**  


    The interactive Visualforce example shows you how to implement Streaming API from a Visualforce page. The sample uses the Dojo library and CometD to subscribe to PushTopic events.

-   **[Example: Authentication](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-authentication-intro.md)**  


    You can set up a simple authentication scheme for developer testing. For production systems, use robust authorization, such as OAuth 2.0.


