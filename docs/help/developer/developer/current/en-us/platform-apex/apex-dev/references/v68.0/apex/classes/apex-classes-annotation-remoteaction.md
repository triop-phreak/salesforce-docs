---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33ba0b50aebd1e885e080f80fc5c4e2dfd1c0ef7b7bc588c787fa9b6f20789a9
title: RemoteAction Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-remoteaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-remoteaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1acb0471033e0fefb050104d505680c9afa7edf8db524d7101a12bbf9199373
products:
  - Salesforce Platform
---

# RemoteAction Annotation

The `RemoteAction` annotation provides support for Apex methods used in Visualforce to be called via JavaScript. This process is often referred to as JavaScript remoting.

**note:** Methods with the `RemoteAction` annotation must be `static` and either `global` or `public`.

Add the Apex class as a custom controller or a controller extension to your page.



```apex
<apex:page controller="MyController" extension="MyExtension">
```

**warning:** Adding a controller or controller extension grants access to all `@RemoteAction` methods in that Apex class, even if those methods aren’t used in the page. Anyone who can view the page can execute all `@RemoteAction` methods and provide fake or malicious data to the controller.

Then, add the request as a JavaScript function call. A simple JavaScript remoting invocation takes the following form, where _namespace_, _MyController_, _method_, and _callbackFunction_ are placeholder values.



```javascript
[namespace.]MyController.method(
    [parameters...,]
    callbackFunction,
    [configuration]
);
```

| Element                       | Description                                                                                                                                                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `namespace`                   | The namespace of the controller class. The namespace element is required if your organization has a namespace defined, or if the class comes from an installed package.                                                       |
| `MyController`, `MyExtension` | The name of your Apex controller or extension.                                                                                                                                                                                |
| `method`                      | The name of the Apex method you’re calling.                                                                                                                                                                                   |
| `parameters`                  | A comma-separated list of parameters that your method takes.                                                                                                                                                                  |
| `callbackFunction`            | The name of the JavaScript function that handles the response from the controller. You can also declare an anonymous function inline. `callbackFunction` receives the status of the method call and the result as parameters. |
| `configuration`               | Configures the handling of the remote call and response. Use this element to change the behavior of a remoting call, such as whether to escape the Apex method’s response.                                                    |

In your controller, your Apex method declaration is preceded with the `@RemoteAction` annotation like this:



```apex
@RemoteAction
global static String getItemId(String objectName) { ... }
```

Apex `@RemoteAction` methods must be `static` and either `global` or `public`.

Your method can take Apex primitives, collections, typed and generic sObjects, and user-defined Apex classes and interfaces as arguments. Generic sObjects must have an ID or sobjectType value to identify actual type. Interface parameters must have an apexType to identify actual type. Your method can return Apex primitives, sObjects, collections, user-defined Apex classes and enums, `SaveResult`, `UpsertResult`, `DeleteResult`, `SelectOption`, or `PageReference`.

For more information, see “JavaScript Remoting for Apex Controllers” in the _Visualforce Developer's Guide_.
