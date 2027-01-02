---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bf71a7675961bbf740f0f655c93a072ddb79e02aa7137ac85dbe26de3a61656
title: Subscribe to Aura Application Events in LWC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-intro.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21dd53004e01c6b983485a3fec33efd478f4375acb672f208bd04b3c725e2d52
products:
  - Service Cloud
---

# Subscribe to Aura Application Events in LWC

Subscribe to Aura application events using their corresponding Lightning message channels.

Aura application events are received by all rendered Aura components, even those on background tabs. By default, the Lightning message channel events are received by active components only, such as those on the foreground tab or in activated utility bar components. Your component can receive all Lightning message channel events by subscribing with the optional `APPLICATION_SCOPE` parameter. For more information, see [Define the Scope of the Message Service](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-scope.html).

-   **[lightning__tabClosed](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabclosed.md)**  


    A Lightning message channel that corresponds to the `lightning:tabClosed` Aura app event.

-   **[lightning__tabCreated](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabcreated.md)**  


    A Lightning message channel that corresponds to the `lightning:tabCreated` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

-   **[lightning__tabFocused](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabfocused.md)**  


    A Lightning message channel that corresponds to the `lightning:tabFocused` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

-   **[lightning__tabRefreshed](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabrefreshed.md)**  


    A Lightning message channel that corresponds to the `lightning:tabRefreshed` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

-   **[lightning__tabReplaced](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabreplaced.md)**  


    A Lightning message channel that corresponds to the `lightning:tabReplaced` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

-   **[lightning__tabUpdated](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabupdated.md)**  


    A Lightning message channel that corresponds to the `lightning:tabUpdated` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.


