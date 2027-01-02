---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bc4a552fe0c6d2a369d7b48b6ee76b51d088246272264dca55ddf0e4d259a82
title: Define the Scope of the Message Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/message-channel/use-message-channel-scope.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-scope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8cde90f3c6e2c758ac58476f927289fb06bf86c47a0f3a4617b7858fcfe2097
products:
  - Salesforce Platform
---
# Define the Scope of the Message Service

The Lightning message service lets you define the scope of where subscribing components receive messages in your application. You can limit the scope to the active area of the application or set the scope to the entire application.

**important:** For Lightning web components, the scoping feature is available only when using `@wire(MessageContext)`.

The application's active area includes selected navigation tabs and items, utility items, and ES6 libraries. Utility items are always active. Navigation tabs and items include:

- Standard navigation tabs
- Console navigation workspace tabs
- Console navigation subtabs
- Console navigation items

![Diagram illustrating active subscription scope regions versus application subscription scope regions](https://developer.salesforce.com/media/lms_scope.png)

To receive messages on a message channel from anywhere in the application, import `APPLICATION_SCOPE` from `lightning/messageService`. Then, call `subscribe()` and pass `{ scope: APPLICATION_SCOPE }` for the optional fourth `subscriberOptions` parameter.

```javascript
// Import message service features.
import {
    subscribe,
    unsubscribe,
    APPLICATION_SCOPE,
    MessageContext
} from 'lightning/messageService';

// Import your message channel
import RECORD_SELECTED_CHANNEL from '@salesforce/messageChannel/Record_Selected__c';

// To pass scope, you must get a message context.
@wire(MessageContext)
    messageContext;

// Pass scope to the subscribe() method.
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                recordSelected,
                (message) => this.handleMessage(message),
                { scope: APPLICATION_SCOPE }
            );
        }
    }
```

Receiving messages from the active area is the default behavior. You don’t need to include the scope property to limit scope to the active area.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has several examples that demonstrate Lightning message service usage. Look for components that start with `lms`, such as [lmsPublisherWebComponent](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/lmsPublisherWebComponent).

**See Also**

- [Create a Message Channel](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-intro.md)
