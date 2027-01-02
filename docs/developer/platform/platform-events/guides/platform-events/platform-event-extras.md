---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ff2fa46e4fb4245411cfaea69111b7270207f8d659b425ea8692462afc72861
title: Platform Event Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-event-extras.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-extras.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d6120197ef2b4ca1e194350373f69645602eaeb801b301eceb81f811dd8dc9f
products:
  - Salesforce Platform
---

# Platform Event Considerations

Learn about special behaviors related to defining, publishing, and subscribing to platform events. Learn how to test platform events. And get an overview of the various events that Salesforce offers.

-   **[Considerations for Defining and Publishing Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-considerations.md)**  


    Take note of the considerations when defining and publishing platform events.

-   **[Considerations for Subscribing to Platform Events with Processes and Flows](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-process-considerations.md)**  


    Before you use processes or flows to subscribe to platform events, familiarize yourself with these considerations.

-   **[Considerations for Publishing and Subscribing to Platform Events with Apex and APIs](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-api-considerations.md)**  


    Before you use Apex or Salesforce APIs to publish and subscribe to platform events, familiarize yourself with these considerations.

-   **[Decoupled Publishing and Subscription](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-considerations-decoupled-processes.md)**  


    When the publish behavior of a platform event is set to **Publish Immediately**, it’s published outside of a Lightning Platform database transaction. As a result, the publishing and subscription processes are decoupled—the subscription process can’t assume that an action made by the publishing transaction is committed before an event message is received. Familiarize yourself with some scenarios that can occur from the decoupled behavior.

-   **[What’s the Difference Between the Salesforce Events?](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-intro-other-events.md)**  


    Salesforce offers various features that use events, some of which are based on standard platform events. Other features are event-like but aren’t event notifications.


