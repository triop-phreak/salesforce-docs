---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73e5e12a455b782ddd3223a2b41e80c8dc4e30b0691c8b0ac9cfcbe2a2860de1
title: Calling a Server-Side Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-actions-call.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2492f607ca18e5713c89f9c706096ff64475e518eb283c024265333563eb3ae
products:
  - Salesforce Platform
---

# Calling a Server-Side Action

Call a server-side controller action from a client-side controller. In the client-side controller, you set a callback, which is called after the server-side action is completed. A server-side action can return any object containing serializable JSON data.

A client-side controller is a JavaScript object in object-literal notation containing a map of name-value pairs.

Let’s say that you want to trigger a server-call from a component. The following component contains a button that’s wired to a client-side controller `echo` action. `SimpleServerSideController` contains a method that returns a string passed in from the client-side controller.

```nolang
<aura:component controller="SimpleServerSideController">
    <aura:attribute name="firstName" type="String" default="world"/>
    <lightning:button label="Call server" onclick="{!c.echo}"/>
</aura:component>
```

This client-side controller includes an `echo` action that executes a `serverEcho` method on a server-side controller.

**tip:** Use unique names for client-side and server-side actions in a component. A JavaScript function (client-side action) with the same name as an Apex method (server-side action ) can lead to hard-to-debug issues. In debug mode, the framework logs a browser console warning about the clashing client-side and server-side action names.


```javascript
({
    "echo" : function(cmp) {
        // create a one-time use instance of the serverEcho action
        // in the server-side controller
        var action = cmp.get("c.serverEcho");
        action.setParams({ firstName : cmp.get("v.firstName") });

        // Create a callback that is executed after 
        // the server-side action returns
        action.setCallback(this, function(response) {
            var state = response.getState();
            if (state === "SUCCESS") {
                // Alert the user with the value returned 
                // from the server
                alert("From server: " + response.getReturnValue());

                // You would typically fire a event here to trigger 
                // client-side notification that the server-side 
                // action is complete
            }
            else if (state === "INCOMPLETE") {
                // do something
            }
            else if (state === "ERROR") {
                var errors = response.getError();
                if (errors) {
                    if (errors[0] && errors[0].message) {
                        console.log("Error message: " + 
                                 errors[0].message);
                    }
                } else {
                    console.log("Unknown error");
                }
            }
        });

        // optionally set storable, abortable, background flag here

        // A client-side action could cause multiple events, 
        // which could trigger other events and 
        // other server-side action calls.
        // $A.enqueueAction adds the server-side action to the queue.
        $A.enqueueAction(action);
    }
})
```

In the client-side controller, we use the value provider of `c` to invoke a server-side controller action. We also use the `c` syntax in markup to invoke a client-side controller action.

The `cmp.get("c.serverEcho")` call indicates that we’re calling the `serverEcho` method in the server-side controller. The method name in the server-side controller must match everything after the `c.` in the client-side call. In this case, that’s `serverEcho`.

The implementation of the `serverEcho` Apex method is shown in [Apex Server-Side Controller Overview](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex.md).

Use `action.setParams()` to set data to be passed to the server-side controller. The following call sets the value of the `firstName` argument on the server-side controller’s `serverEcho` method based on the `firstName` attribute value.

```javascript
action.setParams({ firstName : cmp.get("v.firstName") });
```

`action.setCallback()` sets a callback action that is invoked after the server-side action returns.

```javascript
action.setCallback(this, function(response) { ... });
```

The server-side action results are available in the `response` variable, which is the argument of the callback.

`response.getState()` gets the state of the action returned from the server.

**note:** You don’t need a `cmp.isValid()` check in the callback in a client-side controller when you reference the component associated with the client-side controller. The framework automatically checks that the component is valid.

`response.getReturnValue()` gets the value returned from the server. In this example, the callback function alerts the user with the value returned from the server.

`$A.enqueueAction(action)` adds the server-side controller action to the queue of actions to be executed. Actions that are enqueued will run at the end of the event loop. Rather than sending a separate request for each individual action, the framework processes the event chain and batches the queued actions into fewer, more efficient requests.

Actions are sent to the server asynchronously, and can execute and return in any order. Action callbacks are also asynchronous, and can execute in a different order than the actions themselves. See [Batching of Server-side Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-batching.md).

-   **[Passing Data to an Apex Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-pass-data.md)**  


    Use `action.setParams()` in JavaScript to set data to pass to an Apex controller.

-   **[Returning Data from an Apex Server-Side Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-returning-data.md)**  


    Return results from a server-side controller to a client-side controller using the `return` statement. Results data must be serializable into JSON format.

-   **[Returning Errors from an Apex Server-Side Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-custom-errors.md)**  


    Create and throw a `System.AuraHandledException` from your Apex controller to return a custom error message to a JavaScript controller.

-   **[Action States](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-states.md)**  


    Call a server-side controller action from a client-side controller. The action can have different states during processing.


**See Also**  


-   [Handling Events with Client-Side Controllers](https://developer.salesforce.com/docs/platform/aura-platform/js/js-client-side-controller.md)
-   [Passing Data to an Apex Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-pass-data.md)
-   [Queuing of Server-Side Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-queue.md)
-   [Action States](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-states.md)
-   [Checking Component Validity](https://developer.salesforce.com/docs/platform/aura-platform/js/js-cmp-isvalid.md)
-   [Action Limits and Considerations](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-limits.md)

