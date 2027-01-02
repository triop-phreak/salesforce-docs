---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acf6291621fc853023fb6ae4a6abbe71f61405e7def1e2d8d1a3e5b41e81ec30
title: Creating Server-Side Logic with Controllers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 860bfc4bdfb34f783d7faa61a6214546fc799c78d7f7a39d0021c046e8d49d0e
products:
  - Salesforce Platform
---

# Creating Server-Side Logic with Controllers

The framework supports client-side (JavaScript) and server-side (Apex) controllers. An event is always wired to a client-side controller action, which can in turn call an Apex controller action. For example, a client-side controller might handle an event and call an Apex controller action to persist a record.

Server-side actions make a round trip from the client to the server and back again, so they usually complete more slowly than client-side actions.

For more details on the process of calling a server-side action, see [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.md).

-   **[Apex Server-Side Controller Overview](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex.md)**  


    Create a server-side controller in Apex and use the `@AuraEnabled` annotation to enable access to the controller method.

-   **[AuraEnabled Annotation](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-auraenabled-annotation.md)**  


    The `AuraEnabled` annotation enables Lightning components to access Apex methods and properties.

-   **[Creating an Apex Server-Side Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-create.md)**  


    Use the Developer Console to create an Apex server-side controller.

-   **[Using Apex to Work with Salesforce Records](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-records.md)**  


    Use Apex only if you need to customize your user interface to do more than what Lightning Data Service allows, such as using a SOQL query to select certain records. Apex provisions data that’s not managed and you must handle data refresh on your own.

-   **[Granting User Access for Apex Classes](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-grant-permission.md)**  


    An authenticated or guest user can access an `@AuraEnabled` Apex method only when the user’s profile or an assigned permission set allows access to the Apex class.

-   **[Securing Data in Apex Controllers](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-crud-fls.md)**  


    In API version 67.0 and later, Apex runs in user mode by default, meaning that the current user’s permissions and field-level security (FLS) are enforced during code execution. To ignore the FLS and object permissions of the current user, you must explicitly set a database operation or query to run in system mode. Also, Apex classes enforce record sharing rules by default. If you don’t want to enforce sharing rules, then you must declare a class with the `without sharing` keyword.

-   **[Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.md)**  


    Call a server-side controller action from a client-side controller. In the client-side controller, you set a callback, which is called after the server-side action is completed. A server-side action can return any object containing serializable JSON data.

-   **[Queuing of Server-Side Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-queue.md)**  


    The framework queues up actions before sending them to the server. Actions are grouped together into batches, and then sent to the server together. This process enables the framework to reduce network traffic by batching multiple actions into fewer, more efficient requests.

-   **[Storable Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-actions.md)**  


    Enhance your component’s performance by marking actions as storable (cacheable) to quickly show cached data from client-side storage without waiting for a server trip. If the cached data is stale, the framework retrieves the latest data from the server. Caching is especially beneficial for users on high latency, slow, or unreliable connections such as 3G networks.

-   **[Abortable Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-abortable-actions.md)**  


    Mark an action as abortable to make it potentially abortable while it's queued to be sent to the server. An abortable action in the queue is not sent to the server if the component that created the action is no longer valid, that is `cmp.isValid() == false`. A component is automatically destroyed and marked invalid by the framework when it is unrendered.

-   **[Action Limits and Considerations](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-limits.md)**  


    Keep the following limits and other considerations in mind when using server-side actions.


