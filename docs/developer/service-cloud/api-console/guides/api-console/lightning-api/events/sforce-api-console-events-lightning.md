---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dfa6393c6dae3c063d43615a994834e72a3cdd32004f86f6255e936b74fbacd
title: Events for
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-lightning.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-lightning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b686e7c63788f9927e3336af03a0e42abad7b9712285bd9dc4a63d2a80d05db
products:
  - Service Cloud
---

# Events for

Use events and handlers in your Aura components and controllers to respond to events like workspace tabs opening, closing, or gaining focus. In Lightning web components, subscribe to Aura application events using their corresponding Lightning message channels.

Aura application events are received by all rendered Aura components, even those on background tabs. By default, the Lightning message channel events are received by active components only, such as those on the foreground tab or in activated utility bar components. Your component can receive all Lightning message channel events by subscribing with the optional `APPLICATION_SCOPE` parameter. For more information, see [Define the Scope of the Message Service](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-scope.html).

-   **[lightning:tabClosed](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabclosed.md)**  


    Indicates that a tab has been closed.

-   **[lightning:tabCreated](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabcreated.md)**  


    Indicates that a tab has been created successfully.

-   **[lightning:tabFocused](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabfocused.md)**  


    Indicates a tab was focused.

-   **[lightning:tabRefreshed](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabrefreshed.md)**  


    Indicates that a tab has been refreshed.

-   **[lightning:tabReplaced](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabreplaced.md)**  


    Indicates that a tab has been replaced successfully.

-   **[lightning:tabUpdated](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabupdated.md)**  


    Indicates that a tab has been updated successfully.

-   **[Subscribe to Aura Application Events in LWC](https://developer.salesforce.com/docs/service/api-console/lwc/sforce-api-console-lwc-intro.md)**  


    Subscribe to Aura application events using their corresponding Lightning message channels.

-   **[Lightning Web Component Events for Enhanced Messaging](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-enhanced-messaging-lwc-events.md)**  


    JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. A few events are specific to Messaging. These events apply to Lightning web components in Lightning Experience only.

-   **[Aura Events for Enhanced Messaging](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-messaging-events.md)**  


    JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. A few events are specific to Messaging. These events apply to Aura components in Lightning Experience only.

-   **[Events for Chat](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-liveagent-events.md)**  


    JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. A few events are specific to Chat. These events apply to Lightning Experience only.

-   **[Events for Omni-Channel](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-omnichannel-events.md)**  


    JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. There are a few events that are specific to Omni-Channel. These events apply to Lightning Experience only.


