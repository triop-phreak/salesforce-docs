---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d27bcbfb5cdf2a187da41238821f532303cdb62ce67c7c7859cdd30d60235b7
title: Asynchronous Code in Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-asynchronous-components.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-asynchronous-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9704296cb2147705b6c37b74b79e3a44311d64126e26859491418029ba603f37
products:
  - AppExchange
---

# Asynchronous Code in Components

Hackers can manipulate the timing of asynchronous code to produce malicious results. To preserve current execution context, wrap asynchronous function calls or batch actions into a single request.

When you use an asynchronous function such as `setTimeout()` and `setInterval()` to reference a component, you exit the framework’s lifecycle. If you navigate elsewhere in the user interface while asynchronous code is executing, the framework unrenders and destroys the component that made the asynchronous request. You can still have a reference to that component, but it’s no longer valid. Hackers exploit this vulnerability in harmful ways, for example, crash an app.

To reenter the framework safely, wrap the code in the `$A.getCallback()` function. Then, to ensure that the component is still valid, use the `component.isValid()` function before executing anything in the callback. Alternatively, batch multiple actions into one request by using `enqueueAction()`.

**note:** This vulnerability doesn’t apply to components created against the Summer ’17 release (API v40.0) or later.

These examples depict the security violation and how to fix it.

## Aura Example

The `setInterval()` function gives you access to the document object model (DOM). However, accessing the DOM with `setInterval()` occurs in a context outside of the Lightning framework. There are no guarantees about the parent component’s state—it’s possible the function doesn’t have a parent component at all. If the state changes, the callback function can act on data that it doesn’t own, or it can wait for data that never shows up. In these scenarios, the app throws an error message that halts the entire Salesforce page, and the component stops responding.

```nolang
vars.Timer = setInterval(function(){ helper.action(component); },1);
```

## Revised Code Using getCallback() Example

To reenter the framework safely, wrap the code in the `$A.getCallback()` function. Then, to ensure that the component is still valid, use the `component.isValid()` function before executing anything in the callback.

Use `$A.getCallback()` to wrap any code that accesses a component outside the normal re rendering lifecycle, such as in a `setTimeout()` or `setInterval()` call. `$A.getCallback()` preserves the current execution context and grants the correct access level to the asynchronous code. Otherwise, the framework loses context and only allows access to global resources.

```nolang
window.setTimeout(
   $A.getCallback(function() {
      if(cmp.isValid()){ 
         cmp.set("v.visible", true); 
      }
   }), 5000
);

```

## Revised Code Using enqueueAction() Example

Alternatively, use `enqueueAction()`, which adds the server-side controller action to the queue of actions to be executed. Rather than sending a separate request for each individual action, the framework processes the event chain and batches the actions in the queue into one request. The actions are asynchronous and have callbacks.

```nolang
var action = component.get(“c.usually_a_server_side_controller”);
action.setCallback(this, function()(response) {...});
$A.enqueueAction(action2);

```

To learn more, check out our [Secure Client-Side Development module](https://trailhead.salesforce.com/en/content/learn/modules/secure-clientside-development) on Trailhead.

