---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 407c73139bb3d861ea79d16af61b67a78fd0428b067eacf97e316f6bb8afaa3d
title: JavaScript Remoting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/invokingapex/apex-invoking-javascript-remoting.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-invoking-javascript-remoting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d80d9b89cba04b64f1e42f75563356c0bad3b4eead4ababafab15cba4a0a349
products:
  - Salesforce Platform
---

# JavaScript Remoting

Use JavaScript remoting in Visualforce to call methods in Apex controllers from JavaScript. Create pages with complex, dynamic behavior that isn’t possible with the standard Visualforce AJAX components.

Features implemented using JavaScript remoting require three elements:

- The remote method invocation you add to the Visualforce page, written in JavaScript.
- The remote method definition in your Apex controller class. This method definition is written in Apex, but there are some important differences from normal action methods.
- The response handler callback function you add to or include in your Visualforce page, written in JavaScript.

In your controller, your Apex method declaration is preceded with the `@RemoteAction` annotation like this:



```apex
@RemoteAction
global static String getItemId(String objectName) { ... }
```

Apex `@RemoteAction` methods must be `static` and either `global` or `public`.

Add the Apex class as a custom controller or a controller extension to your page.



```apex
<apex:page controller="MyController" extension="MyExtension">
```

**warning:** Adding a controller or controller extension grants access to all `@RemoteAction` methods in that Apex class, even if those methods aren’t used in the page. Anyone who can view the page can execute all `@RemoteAction` methods and provide fake or malicious data to the controller.

Then, add the request as a JavaScript function call. A simple JavaScript remoting invocation takes the following form. In this syntax, _namespace_, _MyController_, _method_, and _callbackFunction_ are placeholder values.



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
| `configuration`               | Configures the handling of the remote call and response. Use this element to change the behavior of a remoting call, such as whether or not to escape the Apex method’s response.                                             |

For more information, see _JavaScript Remoting for Apex Controllers_ in the _Visualforce Developer's Guide_.
