---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8f656fd58483e86fd85f594ff647d1dc358ba21e9bd143ea7184d51ddd859dd
title: Subscribe to Platform Event Notifications in a Lightning Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-lc.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-lc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 644a0180ccb967209cedd70f2ea6a37030f03f413ac79cfcd57cb6b8919eaa45
products:
  - Salesforce Platform
---

# Subscribe to Platform Event Notifications in a Lightning Component

Subscribe to platform events with the `empApi` component in your Lightning web component or Aura component. The `empApi` component provides access to methods for subscribing to a streaming channel and listening to event messages.

The `empApi` component uses a shared CometD-based Streaming API connection, enabling you to run multiple streaming apps in the browser for one user. The connection isn’t shared across user sessions in other browsers. The `empApi` component only supports one user per browser. Multiple user sessions aren't supported in one browser.

The event delivery allocation applies for the `empApi` component. The allocation is per channel and per unique browser session. Also, the concurrent CometD client limit applies to the `empApi` component. Each logged-in user using `empApi` counts as one concurrent client. The `empApi` component isn’t recommended for apps or sites that are used by a large number of users, such as Experience Cloud sites, because the limit can be reached. This limit is shared with other CometD clients. For more information, see [Platform Event Allocations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-limits.md).

**note:** As of Spring ’19 (API version 45.0), you can build Lightning components using two programming models: the Lightning Web Components model, and the original Aura Components model. Lightning web components are custom HTML elements built using HTML and modern JavaScript. Lightning web components and Aura components can coexist and interoperate on a page.

## Subscribe in a Lightning Web Component

To use the `empApi` methods in your Lightning web component, import the methods from the `lightning/empApi` module as follows.

```javascript
import { subscribe, unsubscribe, onError, setDebugFlag, isEmpEnabled } 
    from 'lightning/empApi';
```

Then call the imported methods in your JavaScript code.

For an example of how to use the `lightning/empApi` module and a complete reference, see the [lightning-emp-api documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning-emp-api/documentation) in the *Lightning Component Library*.

## Subscribe in an Aura Component

To use the `empApi` methods in your Aura component, add the `lightning:empApi` component inside your custom component and assign an `aura:id` attribute to it.

`<lightning:empApi aura:id="empApi"/>`

Then in the client-side controller, add functions to call the component methods.

For an example of how to use the `lightning:empApi` component and a complete reference, see the [lightning:empApi documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning:empApi/documentation) in the *Lightning Component Library*.

