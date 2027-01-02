---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d46944b13969c17a15b433b57cabd836e7c0416352e79623b480300f1daad39
title: Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-action.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4f70cd93cc015212cff3a755ff1e9e528312cd60b6b572164e31460f292a215
products:
  - Salesforce Platform
---

# Action

`Action` contains methods to work with JavaScript actions that you can use to communicate with Apex classes.

## Methods

-   **[getError()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-geterror.md)**  


    Returns an array of error objects for server-side actions only. Each error object has a message field. In any mode except `PROD` mode, each object also has a stack field, which is a list describing the execution stack when the error occurred.

-   **[getName()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-getname.md)**  


    Returns the name of an action.

-   **[getParam()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-getparam.md)**  


    Returns an action parameter value for a parameter name.

-   **[getParams()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-getparams.md)**  


    Returns the collection of parameters for an action.

-   **[getReturnValue()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-getreturnvalue.md)**  


    Gets the return value of an Apex action. An Apex action can return any object containing serializable JSON data.

-   **[getState()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-getstate.md)**  


    Returns the current state of an action. Check the state of the action in the callback after an Apex action completes.

-   **[isBackground()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-isbackground.md)**  


    Returns `true` if the action is enqueued in the background, `false` if it’s enqueued in the foreground.

-   **[setAbortable()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setabortable.md)**  


    Sets an action as abortable. If the component is not valid, abortable actions are not sent to the server. A component is automatically destroyed and marked invalid by the framework when it is unrendered. Actions not marked abortable are always sent to the server regardless of the validity of the component.

-   **[setBackground()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setbackground.md)**  


    Sets the action to run as a background action. This cannot be unset. Background actions are usually long running and lower priority actions. A background action is useful when you want your app to remain responsive to a user while it executes a low priority, long-running action. A rough guideline is to use a background action if it takes more than five seconds for the response to return from the server.

-   **[setCallback()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setcallback.md)**  


    Sets the callback function that is executed after an Apex action returns.

-   **[setParam()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setparam.md)**  


    Sets a single parameter for an action. Use parameters to pass data to an Apex action.

-   **[setParams()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setparams.md)**  


    Sets parameters for an action. Use parameters to pass data to an Apex action.

-   **[setStorable()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setstorable.md)**  


    Marks an Apex action as storable to have its response stored in the framework’s client-side cache . Enhance your component’s performance by marking actions as storable (cacheable) to quickly show cached data from client-side storage without waiting for a server trip. If the cached data is stale, the framework retrieves the latest data from the server. Caching is especially beneficial for users on high latency, slow, or unreliable connections such as 3G networks.


