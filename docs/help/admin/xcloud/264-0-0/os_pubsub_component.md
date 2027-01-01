---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe8033ab037d2d69e54e1de99b1a2aeca7d067618371c7c6d4c693c646c8d35
title: Pubsub Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pubsub_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pubsub_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 332a4fa277b6c43a7d3d153425d7baa9862871633ae631e325b1e88ff3e7a673
description: For the managed package runtime, the Pubsub Component enables data sharing and passing messages between components that aren’t ancestors. Multiple components can register and receive data from the same channel.
products:
  - Omnistudio
release: "264"
---
# Pubsub Component (Managed Package)

For the managed package runtime, the _Pubsub Component_ enables data sharing and passing messages between components that aren’t ancestors. Multiple components can register and receive data from the same channel.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

This component exposes 4 functions:

- register
- unregister
- fire
- shouldExecuteCallbackHandler.shouldExecuteCallback

To use your component as a listener, add your handler object with the events it wants to handle as a property on your LWC. Then, unregister the handlers in the disconnectedCallback. It’s important to unregister components to ensure that you don’t leak DOM components into memory or cause potential errors by continuing to receive and process events on disconnected and disposed LWC components.

```javascript
import {LightningElement} from "lwc";
import pubsub from "vlocity_ins/pubsub";

export default class MyLwc extends LightningElement {
    connectedCallback() {
        this._myPubSubHandlers = {
            onresult: this.myResultHandler.bind(this)
        };
        pubsub.register(this.channel, this._myPubSubHandlers);
    }

    disconnectedCallback() {
        pubsub.unregister(this.channel, this._myPubSubHandlers);
    }

    myResultHandler(event) {
        // handle the event.
    }
}
```

## Available Methods

## Register

Register a set of event handlers to a specific channel.

```javascript
this._myPubSubHandlers = {
        onresult: this.myResultHandler.bind(this)
    };
    pubsub.register(this.channel, this._myPubSubHandlers);
```

## Unregister

Unregister your set of event handlers from a channel. Always unregister event handlers when a component is disposed or disconnected to avoid memory leaks or potential errors. In addition, to be properly unregistered event handlers, pass both the channel name and instance of your event handler objects.

```javascript
 disconnectedCallback() {
        pubsub.unregister(this.channel, this._myPubSubHandlers);
    }
```

## Fire

Fire an event over a specific channel to all registered handlers. The payload can be any object. However, make sure your handlers expect that particular structure. For example, if you intend to send a JSON object with various keys, your handlers should know what those keys are.

```javascript
pubsub.fire("Channel Name", "Event name", { /* payload */ });
```

## shouldExecuteCallbackHandler.shouldExecuteCallback

Override this function to implement a check before executing the registered callback. This function returns true if you want the callback to execute or return false. The default value returned is true.

```javascript
pubsub.shouldExecuteCallbackHandler.shouldExecuteCallback = (callback, payload) => {
        //implement the function to return true if you want the callback to execute else return false.
        if (condition) { //some condition.
            return true;
        } else {
            return false;
        }
    }
```

**NOTE:** This is a global function that applies to all users of the pubsub fire event on the same page.

- **[Pubsub Component ReadMe Previous Releases (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_pubsub_component_previous_releases.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains the Pubsub Component ReadMe for older releases.